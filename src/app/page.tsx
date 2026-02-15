"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { nanoid } from "nanoid";
import { listPages, deletePage } from "@/lib/storage";
import type { PageData } from "@/lib/types";
import {
  Plus,
  Layers,
  Pencil,
  Trash2,
  Eye,
  FileText,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [pages, setPages] = useState<PageData[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPages(listPages());
  }, []);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm("Delete this page?")) {
      deletePage(id);
      setPages(listPages());
    }
  };

  const newPageId = useMemo(() => nanoid(10), []);

  if (!mounted) return null;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-logo">
          <div className="dashboard-logo-icon">
            <Layers size={22} />
          </div>
          <div>
            <h1>PageBuilder</h1>
            <p>Visual Page Editor</p>
          </div>
        </div>
        <div className="dashboard-actions">
          <Link href={`/editor/${newPageId}`} className="btn-primary">
            <Plus size={18} />
            New Page
          </Link>
        </div>
      </header>

      {pages.length === 0 ? (
        <div className="dashboard-empty">
          <div className="dashboard-empty-icon">
            <FileText size={64} strokeWidth={1} />
          </div>
          <h3>No pages yet</h3>
          <p>Create your first page to get started</p>
          <Link href={`/editor/${newPageId}`} className="btn-primary">
            <Plus size={18} />
            Create Your First Page
          </Link>
        </div>
      ) : (
        <div className="dashboard-grid">
          {pages.map((page) => (
            <Link
              key={page.id}
              href={`/editor/${page.id}`}
              className="page-card"
            >
              <div className="page-card-preview">
                <Layers size={32} strokeWidth={1} />
                {page.published && (
                  <span className="page-card-preview-badge">Published</span>
                )}
              </div>
              <div className="page-card-body">
                <h3 className="page-card-title">{page.title}</h3>
                <div className="page-card-meta">
                  <span>
                    {page.nodes.length} component{page.nodes.length !== 1 ? "s" : ""}
                    {" · "}
                    {new Date(page.updatedAt).toLocaleDateString()}
                  </span>
                  <div className="page-card-actions">
                    <button
                      className="page-card-action-btn"
                      title="Preview"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        router.push(`/preview/${page.id}`);
                      }}
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      className="page-card-action-btn"
                      title="Edit"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        router.push(`/editor/${page.id}`);
                      }}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      className="page-card-action-btn page-card-action-btn--danger"
                      title="Delete"
                      onClick={(e) => handleDelete(e, page.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
