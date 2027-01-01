"use client";

import { useLenis } from "lenis/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type SubmitEvent } from "react";

import type { ReadProjectResponse } from "@/shared/api";
import { gsap, useGSAP } from "@/shared/lib/gsap";

import { useDeleteProject } from "../api/use-delete-project";
import { useSaveProject } from "../api/use-save-project";
import { useUploadResource } from "../api/use-upload-resource";
import { parseProjectForm, toFormErrors } from "../model/project-form";
import { Field } from "./field";
import { ImageUploadButton } from "./image-upload-button";
import styles from "./project-form.module.css";

export function ProjectForm({ project }: { project?: ReadProjectResponse }) {
  const router = useRouter();
  const lenis = useLenis();
  const uploadThumbnail = useUploadResource();
  const uploadContentImage = useUploadResource();
  const saveProject = useSaveProject(project?.slug);
  const deleteProject = useDeleteProject();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiKey, setApiKey] = useState("");
  const [thumbnail, setThumbnail] = useState(project?.thumbnail ?? "");
  const formRef = useRef<HTMLFormElement>(null);
  const apiKeyRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const [isNavigating, startNavigation] = useTransition();
  const isBusy =
    uploadThumbnail.isPending ||
    uploadContentImage.isPending ||
    saveProject.isPending ||
    deleteProject.isPending ||
    isNavigating;

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(formRef.current, { opacity: 0 }, { opacity: 1, delay: 0.3, duration: 0.5, ease: "power1.out" });
    });
  });

  useEffect(() => {
    const label = formRef.current!.querySelector<HTMLLabelElement>("label:has([role='alert'])");
    if (label) {
      label.control?.focus({ preventScroll: true });
      lenis?.scrollTo(label);
    }
  }, [errors, lenis]);

  function handleThumbnailSelect(file: File) {
    setErrors({});
    uploadThumbnail.mutate(
      { apiKey, file },
      {
        onSuccess: ({ url }) => setThumbnail(url),
        onError: (error) => setErrors(toFormErrors(error, "thumbnail")),
      },
    );
  }

  function handleContentImageSelect(file: File) {
    setErrors({});
    uploadContentImage.mutate(
      { apiKey, file },
      {
        onSuccess: ({ url }) => insertContentImage(url),
        onError: (error) => setErrors(toFormErrors(error, "content")),
      },
    );
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    const form = event.currentTarget;
    saveProject.mutate(
      { apiKey, body: parseProjectForm(new FormData(form)) },
      {
        onSuccess: ({ slug }) => {
          if (!project) {
            form.reset();
            setThumbnail("");
          }
          startNavigation(() => router.push(`/projects/${slug}`));
        },
        onError: (error) => setErrors(toFormErrors(error)),
      },
    );
  }

  function handleDelete(slug: string) {
    if (!apiKeyRef.current!.reportValidity()) {
      return;
    }
    if (confirm(`Delete "${slug}"?`)) {
      setErrors({});
      deleteProject.mutate(
        { apiKey, slug },
        {
          onSuccess: () => startNavigation(() => router.replace("/")),
          onError: (error) => setErrors(toFormErrors(error)),
        },
      );
    }
  }

  function insertContentImage(url: string) {
    const content = contentRef.current!;
    content.setRangeText(url, content.selectionStart, content.selectionEnd, "end");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} onInvalid={() => lenis?.reset()} ref={formRef}>
      <fieldset className={styles.fields} disabled={isBusy}>
        <Field id="apiKey" label="API Key" error={errors.apiKey}>
          <input
            id="apiKey"
            type="password"
            value={apiKey}
            onChange={(event) => setApiKey(event.target.value)}
            required
            ref={apiKeyRef}
          />
        </Field>
        <Field id="slug" label="Slug" error={errors.slug}>
          <input id="slug" name="slug" defaultValue={project?.slug} required />
        </Field>
        <Field id="title" label="Title" error={errors.title}>
          <input id="title" name="title" defaultValue={project?.title} required />
        </Field>
        <Field id="description" label="Description" error={errors.description}>
          <input id="description" name="description" defaultValue={project?.description ?? ""} />
        </Field>
        <Field id="themeColor" label="Theme Color" error={errors.themeColor}>
          <input id="themeColor" name="themeColor" defaultValue={project?.themeColor ?? ""} placeholder="#RRGGBB" />
        </Field>
        <Field
          id="thumbnail"
          label="Thumbnail"
          error={errors.thumbnail}
          action={<ImageUploadButton title="Upload thumbnail" apiKeyRef={apiKeyRef} onSelect={handleThumbnailSelect} />}
        >
          <input
            id="thumbnail"
            name="thumbnail"
            value={thumbnail}
            onChange={(event) => setThumbnail(event.target.value)}
          />
        </Field>
        <Field
          id="content"
          label="Content"
          error={errors.content}
          action={
            <ImageUploadButton title="Upload content image" apiKeyRef={apiKeyRef} onSelect={handleContentImageSelect} />
          }
        >
          <textarea id="content" name="content" defaultValue={project?.content} rows={20} required ref={contentRef} />
        </Field>
        <hr />
        <div className={styles.actions}>
          <button>{saveProject.isPending ? "Saving..." : "Save"}</button>{" "}
          {project && (
            <button type="button" onClick={() => handleDelete(project.slug)}>
              {deleteProject.isPending ? "Deleting..." : "Delete"}
            </button>
          )}
          {errors.form && (
            <span className={styles.error} role="alert">
              {" "}
              {errors.form}
            </span>
          )}
        </div>
      </fieldset>
    </form>
  );
}
