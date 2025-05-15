
import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useAnalytics } from "@/hooks/useAnalytics";
import { AnalyticsSummary } from "@/components/dashboard/AnalyticsSummary";
import { PageViewsChart } from "@/components/dashboard/PageViewsChart";
import { DeviceBreakdown } from "@/components/dashboard/DeviceBreakdown";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, LogIn, Plus, Trash } from "lucide-react";
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "@/components/ui/sonner";

type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  tags: string[];
  date: Date;
};

export default function Dashboard() {
  const { analyticsData, loading: analyticsLoading, error: analyticsError } = useAnalytics();
  const { user, signOut } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    imageUrl: "",
    demoUrl: "",
    githubUrl: "",
    tags: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [projectsError, setProjectsError] = useState<string | null>(null);

  // Fetch projects on component mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const projectsCollection = collection(db, "projects");
      const projectsSnapshot = await getDocs(projectsCollection);
      const projectsList = projectsSnapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data(),
        date: doc.data().date?.toDate() || new Date() 
      })) as Project[];
      
      setProjects(projectsList);
      setProjectsError(null);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setProjectsError("Failed to load projects. You may not have permission to access the projects collection.");
      setProjects([]); // Set empty array on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const projectData = {
        ...newProject,
        tags: newProject.tags.split(",").map(tag => tag.trim()),
        date: serverTimestamp()
      };
      
      await addDoc(collection(db, "projects"), projectData);
      
      // Reset form and close dialog
      setNewProject({
        title: "",
        description: "",
        imageUrl: "",
        demoUrl: "",
        githubUrl: "",
        tags: ""
      });
      setIsDialogOpen(false);
      toast.success("Project added successfully");
      
      // Refresh projects list
      fetchProjects();
    } catch (error) {
      console.error("Error adding project:", error);
      toast.error("Failed to add project. Check your Firestore permissions.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setIsLoading(true);
      try {
        await deleteDoc(doc(db, "projects", id));
        toast.success("Project deleted successfully");
        fetchProjects();
      } catch (error) {
        console.error("Error deleting project:", error);
        toast.error("Failed to delete project. Check your Firestore permissions.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <LayoutDashboard className="h-8 w-8" />
            Admin Dashboard
          </h1>
          <div className="flex items-center gap-4">
            {user && (
              <span className="text-sm text-muted-foreground">
                Logged in as: {user.email}
              </span>
            )}
            <Button variant="outline" onClick={signOut}>
              Sign Out
            </Button>
          </div>
        </div>
        
        <Tabs defaultValue="analytics" className="w-full">
          <TabsList className="grid grid-cols-2 md:w-[400px] mb-4">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="projects">Projects Management</TabsTrigger>
          </TabsList>
          
          <TabsContent value="analytics">
            {analyticsLoading && (
              <div className="flex justify-center items-center h-96">
                <div className="animate-pulse text-lg">Loading analytics data...</div>
              </div>
            )}
            
            {analyticsError && (
              <div className="bg-destructive/10 text-destructive p-4 rounded-md mb-4">
                {analyticsError}
              </div>
            )}
            
            {!analyticsLoading && (
              <>
                <AnalyticsSummary data={analyticsData} />
                
                <div className="grid gap-4 md:grid-cols-3 mt-6">
                  <PageViewsChart data={analyticsData} />
                  <DeviceBreakdown data={analyticsData} />
                </div>
              </>
            )}
          </TabsContent>
          
          <TabsContent value="projects">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Projects</h2>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[525px]">
                  <form onSubmit={handleAddProject}>
                    <DialogHeader>
                      <DialogTitle>Add New Project</DialogTitle>
                      <DialogDescription>
                        Fill in the details for your new project. Click save when you're done.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          value={newProject.title}
                          onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        <Input
                          id="description"
                          value={newProject.description}
                          onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="imageUrl">Image URL</Label>
                        <Input
                          id="imageUrl"
                          value={newProject.imageUrl}
                          onChange={(e) => setNewProject({...newProject, imageUrl: e.target.value})}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="demoUrl">Demo URL (Optional)</Label>
                        <Input
                          id="demoUrl"
                          value={newProject.demoUrl}
                          onChange={(e) => setNewProject({...newProject, demoUrl: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="githubUrl">GitHub URL (Optional)</Label>
                        <Input
                          id="githubUrl"
                          value={newProject.githubUrl}
                          onChange={(e) => setNewProject({...newProject, githubUrl: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="tags">Tags (comma separated)</Label>
                        <Input
                          id="tags"
                          value={newProject.tags}
                          onChange={(e) => setNewProject({...newProject, tags: e.target.value})}
                          required
                          placeholder="React, TypeScript, Tailwind"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save Project"}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            
            {isLoading && (
              <div className="flex justify-center items-center h-40">
                <div className="animate-pulse text-lg">Loading projects...</div>
              </div>
            )}
            
            {projectsError && (
              <div className="bg-destructive/10 text-destructive p-4 rounded-md mb-4">
                {projectsError}
              </div>
            )}
            
            {!isLoading && !projectsError && projects.length === 0 && (
              <div className="text-center p-8 border border-dashed rounded-lg">
                <p className="text-muted-foreground">No projects found. Add your first project!</p>
              </div>
            )}
            
            {!isLoading && projects.length > 0 && (
              <div className="border rounded-md">
                <div className="grid grid-cols-1 divide-y">
                  {projects.map((project) => (
                    <div key={project.id} className="p-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{project.title}</h3>
                        <p className="text-sm text-muted-foreground truncate max-w-[400px]">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {project.tags.map((tag, index) => (
                            <span 
                              key={index}
                              className="text-xs bg-secondary px-2 py-0.5 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 p-4 bg-secondary/30 rounded-md">
              <h3 className="font-medium mb-2">Firebase Setup Tip</h3>
              <p className="text-sm text-muted-foreground">
                If you're seeing permission errors, make sure to set up Firestore rules properly in your Firebase console. 
                For a simple admin-only setup, you can use rules like:
              </p>
              <pre className="mt-2 p-3 bg-background rounded text-xs overflow-x-auto">
                {`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == '<your-admin-uid>';
    }
  }
}`}
              </pre>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
