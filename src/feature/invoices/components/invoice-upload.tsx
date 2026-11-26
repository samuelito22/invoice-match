'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/shared/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import {
  FileUpload,
  FileUploadDescription,
  FileUploadDropzone,
  FileUploadDropzoneIcon,
  FileUploadTitle,
} from '@/shared/ui/file-upload';
import { toast } from '@/shared/ui/sonner';
import { Spinner } from '@/shared/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Text } from '@/shared/ui/typography';

import { SAMPLES } from '../lib/samples';

const STATUS_LABEL: Record<string, string> = {
  APPROVED: 'approved automatically',
  NEEDS_REVIEW: 'sent for review',
};

// Two ways in, one pipeline: upload your own PDF, or run a prepared sample.
export const InvoiceUpload = () => {
  const router = useRouter();
  // Which sample is running ('upload' for a file), so only that button spins.
  const [busy, setBusy] = useState<string | null>(null);

  const send = async (body: FormData, key: string) => {
    setBusy(key);
    try {
      const res = await fetch('/api/invoices', { method: 'POST', body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Upload failed');
      toast.success(
        `Invoice ${STATUS_LABEL[data.status] ?? data.status.toLowerCase()}`,
      );
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setBusy(null);
    }
  };

  const upload = (file: File) => {
    const body = new FormData();
    body.set('file', file);
    return send(body, 'upload');
  };

  const runSample = (name: string) => {
    const body = new FormData();
    body.set('sample', name);
    return send(body, name);
  };

  return (
    // flex-col and h-8: shared/ui/tabs keys its horizontal styles on a
    // data-horizontal attribute Base UI doesn't set (it sets data-orientation).
    <Tabs defaultValue="sample" className="flex-col">
      <TabsList className="h-8">
        <TabsTrigger value="sample">Try a sample</TabsTrigger>
        <TabsTrigger value="upload">Upload invoice</TabsTrigger>
      </TabsList>

      <TabsContent value="sample" className="pt-4">
        <div className="grid gap-4 md:grid-cols-3">
          {SAMPLES.map((s) => (
            <Card key={s.name}>
              <CardHeader>
                <CardTitle>{s.label}</CardTitle>
                <CardDescription>{s.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Text size="sm" weight="medium">
                  Expected: {s.outcome}
                </Text>
              </CardContent>
              <CardFooter className="gap-2">
                <Button
                  size="sm"
                  disabled={busy !== null}
                  onClick={() => runSample(s.name)}
                >
                  {busy === s.name && <Spinner />}
                  {busy === s.name ? 'Reading…' : 'Run sample'}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  nativeButton={false}
                  render={
                    <a
                      href={`/samples/${s.name}.pdf`}
                      target="_blank"
                      rel="noreferrer"
                    />
                  }
                >
                  View PDF
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="upload" className="pt-4">
        <FileUpload
          accept="application/pdf"
          maxFiles={1}
          disabled={busy !== null}
          onFileAccept={({ files }) => files[0] && upload(files[0])}
          onFileReject={() => toast.error('Upload a single PDF')}
        >
          <FileUploadDropzone>
            {busy === 'upload' ? (
              <Spinner className="size-6" />
            ) : (
              <FileUploadDropzoneIcon />
            )}
            <FileUploadTitle>
              {busy === 'upload'
                ? 'Reading invoice…'
                : 'Drop an invoice PDF here'}
            </FileUploadTitle>
            <FileUploadDescription>
              or click to choose a file. PDF only, up to 10 MB.
            </FileUploadDescription>
          </FileUploadDropzone>
        </FileUpload>
      </TabsContent>
    </Tabs>
  );
};
