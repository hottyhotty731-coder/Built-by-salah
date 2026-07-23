import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import {
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { db, auth } from "../lib/firebase";
import { Project } from "../types";
import {
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  ArrowLeft,
  LogIn,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Admin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);

  // Form state
  const [formData, setFormData] = useState<Partial<Project>>({
    projectName: "",
    clientName: "",
    description: "",
    websiteUrl: "",
    thumbnailUrl: "",
    techTags: [],
    featured: false,
    order: 0,
  });
  const [tagsInput, setTagsInput] = useState("");

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecking(false);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    const q = query(collection(db, "projects"), orderBy("order", "asc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Project[];
        setProjects(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching projects:", error);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  const login = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      console.error("Login failed", error);
      alert(`Login failed: ${error.message}\n\nIf the popup closes instantly, ensure this app's URL is added to "Authorized Domains" in your Firebase Authentication settings, or try opening the app in a new tab.`);
    }
  };

  const logout = () => {
    auth.signOut();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const projectData = {
        ...formData,
        techTags: tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        order: Number(formData.order) || projects.length,
      };

      if (editingId) {
        await updateDoc(doc(db, "projects", editingId), projectData);
      } else {
        await addDoc(collection(db, "projects"), projectData);
      }

      setEditingId(null);
      setFormData({
        projectName: "",
        clientName: "",
        description: "",
        websiteUrl: "",
        thumbnailUrl: "",
        techTags: [],
        featured: false,
        order: projects.length + 1,
      });
      setTagsInput("");
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Failed to save project.");
    }
  };

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setFormData(project);
    setTagsInput(project.techTags.join(", "));
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      try {
        await deleteDoc(doc(db, "projects", id));
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      projectName: "",
      clientName: "",
      description: "",
      websiteUrl: "",
      thumbnailUrl: "",
      techTags: [],
      featured: false,
      order: projects.length,
    });
    setTagsInput("");
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (!user || user.email !== "amerkhatib104@gmail.com") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6 text-center">
        <div className="max-w-md w-full bg-black/40 p-8 rounded-2xl border border-white/5">
          <h1 className="text-2xl font-bold text-white mb-2">Admin Access</h1>
          <p className="text-white/60 mb-8">
            Please sign in with the authorized account to continue.
          </p>
          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-2 bg-white text-black font-semibold py-3 px-4 rounded-lg hover:bg-white/80 transition-colors"
          >
            <LogIn className="w-5 h-5" />
            Sign in with Google
          </button>

          {user && user.email !== "amerkhatib104@gmail.com" && (
            <p className="text-white/80 text-sm mt-4">
              Unauthorized email: {user.email}. Please sign in with
              amerkhatib104@gmail.com.
            </p>
          )}

          <div className="mt-8">
            <Link
              to="/"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              &larr; Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white font-sans flex flex-col relative selection:bg-white/30 selection:text-black p-6 md:p-12">
      <div className="fixed inset-0 z-[-2]">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=3864&auto=format&fit=crop"
          alt="Background"
          className="w-full h-full object-cover object-center grayscale"
        />
      </div>
      <div className="fixed inset-0 z-[-1] bg-black/80 backdrop-blur-[2px]"></div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </Link>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Portfolio Admin
            </h1>
          </div>
          <button
            onClick={logout}
            className="text-sm px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 backdrop-blur-md transition-colors font-medium"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1 bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl h-fit">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editingId ? "Edit Project" : "Add New Project"}
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                  Project Name
                </label>
                <input
                  type="text"
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder-white/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full bg-black/40 border border-white/10 hover:border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder-white/20 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                  Project Thumbnail URL
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="text"
                    name="thumbnailUrl"
                    value={formData.thumbnailUrl}
                    onChange={handleInputChange}
                    placeholder="https://..."
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder-white/20"
                  />
                  {formData.thumbnailUrl && (
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-black/40 border border-white/10 shrink-0">
                      <img
                        src={formData.thumbnailUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                  Live Website URL
                </label>
                <input
                  type="text"
                  name="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={handleInputChange}
                  placeholder="https://..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder-white/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                  Tech Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="React, Tailwind, Node"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder-white/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                  Order
                </label>
                <input
                  type="number"
                  name="order"
                  value={formData.order || 0}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder-white/20"
                />
              </div>

              <div className="pt-6 flex gap-3">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-white hover:bg-white/80 text-black font-medium py-3 rounded-xl transition-all shadow-lg shadow-white/25 flex items-center justify-center gap-2"
                >
                  {editingId ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  {editingId ? "Update Project" : "Add Project"}
                </button>
                {editingId && (
                  <button
                    onClick={cancelEdit}
                    className="px-5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3 rounded-xl transition-all flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="text-white/50 flex items-center justify-center h-40 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 animate-pulse">
                Loading projects...
              </div>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 flex items-center justify-between group hover:bg-white/10 hover:border-white/30 transition-all shadow-lg"
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-20 h-14 bg-black/40 rounded-lg overflow-hidden shrink-0 border border-white/5">
                        {project.thumbnailUrl && (
                          <img
                            src={project.thumbnailUrl}
                            alt=""
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-0.5">
                          {project.projectName}
                        </h4>
                        <div className="text-xs text-white/50 font-medium">
                          Order: {project.order}{" "}
                          <span className="mx-1.5 opacity-50">•</span>{" "}
                          {project.techTags.join(", ")}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(project)}
                        className="p-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {projects.length === 0 && (
                  <div className="text-center py-16 border border-dashed border-white/20 rounded-3xl bg-white/5 backdrop-blur-md">
                    <p className="text-white/60 font-medium">
                      No projects yet. Add one to get started.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
