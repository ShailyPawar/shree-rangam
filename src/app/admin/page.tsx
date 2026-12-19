"use client";

import React, { useState } from "react";
import {
  Lock,
  Plus,
  Trash2,
  Edit3,
  Building2,
  FileText,
  Mail,
  LogOut,
  CheckCircle2,
} from "lucide-react";
import { BlogPost, Enquiry, Project, ProjectStatus, ProjectType } from "@/lib/types";

export default function AdminPage() {
  const [passcode, setPasscode] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"enquiries" | "projects" | "posts">(
    "enquiries"
  );
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [statusMsg, setStatusMsg] = useState("");

  // Project Form State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [pName, setPName] = useState("");
  const [pStatus, setPStatus] = useState<ProjectStatus>("Ongoing");
  const [pType, setPType] = useState<ProjectType>("Apartments");
  const [pLocation, setPLocation] = useState("");
  const [pPrice, setPPrice] = useState("");
  const [pSizes, setPSizes] = useState("");
  const [pConfig, setPConfig] = useState("");
  const [pRera, setPRera] = useState("");
  const [pOverview, setPOverview] = useState("");
  const [pImage, setPImage] = useState("/images/hero-residence.jpg");
  const [pFeatured, setPFeatured] = useState(true);

  // Post Form State
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [bTitle, setBTitle] = useState("");
  const [bCategory, setBCategory] = useState<"Article" | "Event" | "Launch">("Article");
  const [bDate, setBDate] = useState("");
  const [bExcerpt, setBExcerpt] = useState("");
  const [bContent, setBContent] = useState("");
  const [bImage, setBImage] = useState("/images/hero-residence.jpg");

  const loadAll = async (code: string) => {
    const [enqRes, projRes, postRes] = await Promise.all([
      fetch("/api/enquiries", { headers: { "x-admin-passcode": code } }),
      fetch("/api/projects"),
      fetch("/api/posts"),
    ]);

    if (!enqRes.ok) {
      setAuthError("Invalid passcode. Default demo passcode: shreerangam2026");
      return false;
    }

    const enqData = await enqRes.json();
    const projData = await projRes.json();
    const postData = await postRes.json();

    setEnquiries(enqData.enquiries || []);
    setProjects(projData.projects || []);
    setPosts(postData.posts || []);
    return true;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const ok = await loadAll(passcode);
    if (ok) {
      setAuthenticated(true);
    }
  };

  const notify = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 3000);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-passcode": passcode,
      },
      body: JSON.stringify({
        id: editingProjectId || undefined,
        name: pName,
        status: pStatus,
        type: pType,
        location: pLocation,
        priceLabel: pPrice,
        sizesLabel: pSizes,
        bhkOrPlotConfig: pConfig,
        reraNumber: pRera,
        overview: pOverview,
        galleryImages: [pImage],
        featured: pFeatured,
      }),
    });
    if (res.ok) {
      await loadAll(passcode);
      setEditingProjectId(null);
      setPName("");
      setPLocation("");
      setPPrice("");
      setPSizes("");
      setPConfig("");
      setPRera("");
      setPOverview("");
      notify("Project saved successfully.");
    }
  };

  const handleEditProject = (p: Project) => {
    setEditingProjectId(p.id);
    setPName(p.name);
    setPStatus(p.status);
    setPType(p.type);
    setPLocation(p.location);
    setPPrice(p.priceLabel);
    setPSizes(p.sizesLabel);
    setPConfig(p.bhkOrPlotConfig);
    setPRera(p.reraNumber);
    setPOverview(p.overview);
    setPImage(p.galleryImages[0] || "/images/hero-residence.jpg");
    setPFeatured(p.featured);
  };

  const handleDeleteProject = async (id: string) => {
    const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-passcode": passcode },
    });
    if (res.ok) {
      await loadAll(passcode);
      notify("Project deleted.");
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-passcode": passcode,
      },
      body: JSON.stringify({
        id: editingPostId || undefined,
        title: bTitle,
        category: bCategory,
        date: bDate || "[Date Placeholder]",
        excerpt: bExcerpt,
        content: bContent || bExcerpt,
        image: bImage,
      }),
    });
    if (res.ok) {
      await loadAll(passcode);
      setEditingPostId(null);
      setBTitle("");
      setBDate("");
      setBExcerpt("");
      setBContent("");
      notify("Blog post saved successfully.");
    }
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPostId(post.id);
    setBTitle(post.title);
    setBCategory(post.category);
    setBDate(post.date);
    setBExcerpt(post.excerpt);
    setBContent(post.content);
    setBImage(post.image);
  };

  const handleDeletePost = async (id: string) => {
    const res = await fetch(`/api/posts?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-passcode": passcode },
    });
    if (res.ok) {
      await loadAll(passcode);
      notify("Blog post deleted.");
    }
  };

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-lg"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-center font-serif text-2xl font-bold text-navy-900">
            Shree Rangam Admin Panel
          </h1>
          <p className="mt-1 text-center text-xs text-slate-500">
            Enter your admin passcode to manage projects, blog posts, and
            enquiries.
          </p>

          {authError && (
            <p className="mt-4 rounded-lg bg-red-50 p-2.5 text-center text-xs text-red-700">
              {authError}
            </p>
          )}

          <div className="mt-5">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Passcode
            </label>
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter admin passcode"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-gold-500"
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-navy-900 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Sign In
          </button>
          <p className="mt-3 text-center text-[11px] text-slate-400">
            Default demo passcode: <code>shreerangam2026</code> (override via{" "}
            <code>ADMIN_PASSCODE</code> env var)
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-navy-900">
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Manage projects, prices, images, blog articles, and customer
            enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setAuthenticated(false);
            setPasscode("");
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {statusMsg && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("enquiries")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
            activeTab === "enquiries"
              ? "bg-navy-900 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          <Mail className="h-4 w-4" />
          <span>Enquiries ({enquiries.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("projects")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
            activeTab === "projects"
              ? "bg-navy-900 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          <Building2 className="h-4 w-4" />
          <span>Projects ({projects.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("posts")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
            activeTab === "posts"
              ? "bg-navy-900 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Blog Posts ({posts.length})</span>
        </button>
      </div>

      {/* 1. ENQUIRIES TAB */}
      {activeTab === "enquiries" && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone & Email</th>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    No enquiries submitted yet.
                  </td>
                </tr>
              ) : (
                enquiries.map((e) => (
                  <tr key={e.id}>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {new Date(e.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                        {e.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-navy-900">
                      {e.name}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div>{e.phone}</div>
                      <div className="text-slate-500">{e.email}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">{e.projectInterest}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {e.visitDate && (
                        <div className="font-semibold text-navy-900">
                          Visit: {e.visitDate} ({e.visitTime})
                        </div>
                      )}
                      {e.message}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* 2. PROJECTS TAB */}
      {activeTab === "projects" && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSaveProject}
            className="space-y-4 rounded-2xl border border-slate-200 bg-ivory p-6 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-navy-900">
              <Plus className="h-5 w-5 text-gold-600" />
              <span>{editingProjectId ? "Edit Project" : "Add New Project"}</span>
            </h2>

            <input
              type="text"
              required
              placeholder="Project Name"
              value={pName}
              onChange={(e) => setPName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={pStatus}
                onChange={(e) => setPStatus(e.target.value as ProjectStatus)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Upcoming">Upcoming</option>
              </select>
              <select
                value={pType}
                onChange={(e) => setPType(e.target.value as ProjectType)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Apartments">Apartments</option>
                <option value="Villas">Villas</option>
                <option value="Plots">Plots</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
            <input
              type="text"
              required
              placeholder="Location (e.g. [Area, CITY])"
              value={pLocation}
              onChange={(e) => setPLocation(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Price Range Label"
                value={pPrice}
                onChange={(e) => setPPrice(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Sizes (e.g. 1200-1800 Sq. Ft.)"
                value={pSizes}
                onChange={(e) => setPSizes(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="BHK / Plot Configuration"
              value={pConfig}
              onChange={(e) => setPConfig(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="RERA Registration Number"
              value={pRera}
              onChange={(e) => setPRera(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Image URL (e.g. /images/hero-residence.jpg)"
              value={pImage}
              onChange={(e) => setPImage(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Project Overview"
              value={pOverview}
              onChange={(e) => setPOverview(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={pFeatured}
                onChange={(e) => setPFeatured(e.target.checked)}
              />
              Featured on Home Page
            </label>
            <button
              type="submit"
              className="w-full rounded-lg bg-navy-900 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              {editingProjectId ? "Update Project" : "Save Project"}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-xs font-semibold text-gold-600">
                    {p.status} • {p.type}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {p.location} • {p.priceLabel} • RERA: {p.reraNumber}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditProject(p)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. BLOG POSTS TAB */}
      {activeTab === "posts" && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSavePost}
            className="space-y-4 rounded-2xl border border-slate-200 bg-ivory p-6 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-navy-900">
              <Plus className="h-5 w-5 text-gold-600" />
              <span>{editingPostId ? "Edit Blog Post" : "Add Blog Post"}</span>
            </h2>
            <input
              type="text"
              required
              placeholder="Article Title"
              value={bTitle}
              onChange={(e) => setBTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={bCategory}
                onChange={(e) =>
                  setBCategory(e.target.value as "Article" | "Event" | "Launch")
                }
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Article">Article</option>
                <option value="Event">Event</option>
                <option value="Launch">Launch</option>
              </select>
              <input
                type="text"
                placeholder="Date (e.g. Dec 2026)"
                value={bDate}
                onChange={(e) => setBDate(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="Image URL"
              value={bImage}
              onChange={(e) => setBImage(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              required
              placeholder="Short Excerpt"
              value={bExcerpt}
              onChange={(e) => setBExcerpt(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <textarea
              rows={4}
              placeholder="Full Content"
              value={bContent}
              onChange={(e) => setBContent(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-navy-900 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              {editingPostId ? "Update Post" : "Publish Post"}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-xs font-semibold text-gold-600">
                    {post.category} • {post.date}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    {post.title}
                  </h3>
                  <p className="line-clamp-1 text-xs text-slate-500">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditPost(post)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeletePost(post.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
