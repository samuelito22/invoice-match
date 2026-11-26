'use client';

import { ark } from '@ark-ui/react/factory';
import {
  FileUpload as ArkFileUpload,
  useFileUploadContext as useArkFileUploadContext,
} from '@ark-ui/react/file-upload';
import { FileIcon, UploadIcon, XIcon } from 'lucide-react';
import type React from 'react';
import { createContext, useContext, useEffect, useId, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';

export const useFileUploadContext = useArkFileUploadContext;
/** Reads the nearest `FileUpload`'s state, as `useFileUploadContext` does. */
export const useFileUpload = useArkFileUploadContext;

export const FileUpload = (
  props: React.ComponentProps<typeof ArkFileUpload.Root>,
) => {
  const { className, children, ...rest } = props;

  return (
    <ArkFileUpload.Root
      className={cn(
        'group/file-upload relative flex flex-col gap-3',
        className,
      )}
      data-slot="file-upload"
      {...rest}
    >
      {children}

      <ArkFileUpload.HiddenInput />
    </ArkFileUpload.Root>
  );
};

export const FileUploadTrigger = (
  props: React.ComponentProps<typeof ArkFileUpload.Trigger>,
) => <ArkFileUpload.Trigger data-slot="file-upload-trigger" {...props} />;

/**
 * Lets a `FileUploadTitle` inside a dropzone name it: zag labels the dropzone
 * with `translations.dropzone` ("dropzone"), whatever its title reads.
 */
const FileUploadDropzoneTitleContext = createContext<
  ((id: string | undefined) => void) | undefined
>(undefined);

export const FileUploadDropzone = (
  props: React.ComponentProps<typeof ArkFileUpload.Dropzone>,
) => {
  const { className, ...rest } = props;
  const [titleId, setTitleId] = useState<string>();

  return (
    <FileUploadDropzoneTitleContext.Provider value={setTitleId}>
      <ArkFileUpload.Dropzone
        // An `aria-label` of your own names it instead.
        aria-labelledby={rest['aria-label'] ? undefined : titleId}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center gap-2 px-6 py-8 text-center',
          'border-line border-border-input rounded-lg border-dashed bg-transparent',
          'hover:bg-background-neutral-subtle-hovered active:bg-background-neutral-subtle-pressed',
          'data-cover:absolute data-cover:inset-0 data-cover:flex data-cover:items-center data-cover:justify-center',
          'data-dragging:border-border-selected data-dragging:bg-background-selected',
          'data-invalid:border-border-danger',
          className,
        )}
        data-slot="file-upload-dropzone"
        {...rest}
      />
    </FileUploadDropzoneTitleContext.Provider>
  );
};

export const FileUploadDropzoneIcon = (
  props: React.ComponentProps<typeof ark.div>,
) => {
  const { className, children, ...rest } = props;

  return (
    <ark.div
      className={cn(
        'bg-background-neutral text-text-subtle flex size-10 items-center justify-center rounded-md',
        'group-data-dragging/file-upload:bg-background-selected group-data-dragging/file-upload:text-text-selected',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
      data-slot="file-upload-dropzone-icon"
      {...rest}
    >
      {children || <UploadIcon />}
    </ark.div>
  );
};

export const FileUploadTitle = (
  props: React.ComponentProps<typeof ark.div>,
) => {
  const { className, id, ...rest } = props;
  const fallbackId = useId();
  const titleId = id ?? fallbackId;
  const nameDropzone = useContext(FileUploadDropzoneTitleContext);

  useEffect(() => {
    nameDropzone?.(titleId);
    return () => nameDropzone?.(undefined);
  }, [nameDropzone, titleId]);

  return (
    <ark.div
      className={cn('text-text-default text-sm font-medium', className)}
      data-slot="file-upload-title"
      id={titleId}
      {...rest}
    />
  );
};

export const FileUploadDescription = (
  props: React.ComponentProps<typeof ark.div>,
) => {
  const { className, ...rest } = props;

  return (
    <ark.div
      className={cn('text-text-subtle text-sm', className)}
      data-slot="file-upload-description"
      {...rest}
    />
  );
};

export const FileUploadHelper = (
  props: React.ComponentProps<typeof ark.div>,
) => {
  const { className, ...rest } = props;

  return (
    <ark.div
      className={cn('text-text-subtle text-xs', className)}
      data-slot="file-upload-dropzone-helper"
      {...rest}
    />
  );
};

export const FileUploadItemGroup = (
  props: React.ComponentProps<typeof ArkFileUpload.ItemGroup>,
) => <ArkFileUpload.ItemGroup data-slot="file-upload-item-group" {...props} />;

interface FileUploadListProps extends Omit<
  React.ComponentProps<typeof ArkFileUpload.Item>,
  'file'
> {}

export const FileUploadList = (props: FileUploadListProps) => {
  const { className, ...rest } = props;

  const fileUpload = useFileUpload();

  const files = fileUpload.acceptedFiles;

  if (files.length === 0) {
    return null;
  }

  return (
    <FileUploadItemGroup className="flex flex-col gap-2">
      {files.map((file, index) => {
        const isImage = file.type.startsWith('image/');

        const key = `${file.name}-${index}`;

        return (
          <FileUploadItem
            className={cn(
              'border-line bg-surface flex w-full items-center gap-3 rounded-lg p-2',
              className,
            )}
            file={file}
            key={key}
            {...rest}
          >
            <FileUploadItemPreview
              className="size-8"
              {...(isImage ? { type: 'image/*' } : { type: '.*' })}
            >
              {isImage ? (
                <FileUploadItemPreviewImage />
              ) : (
                <FileIcon aria-hidden="true" className="size-4" />
              )}
            </FileUploadItemPreview>

            <div className="min-w-0 flex-1 overflow-hidden">
              <FileUploadItemName />
              <FileUploadItemSize />
            </div>

            {/* Named by zag after its file ("delete file report.pdf"), which
                `translations.deleteFile` rewords. */}
            <FileUploadItemDeleteTrigger asChild>
              <Button
                className="hover:bg-background-danger-subtler-hovered active:bg-background-danger-subtler-pressed hover:text-text-danger"
                size="icon-sm"
                variant="ghost"
              >
                <XIcon aria-hidden="true" />
              </Button>
            </FileUploadItemDeleteTrigger>
          </FileUploadItem>
        );
      })}
    </FileUploadItemGroup>
  );
};

export const FileUploadItem = (
  props: React.ComponentProps<typeof ArkFileUpload.Item>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkFileUpload.Item
      className={cn('relative inline-flex', className)}
      data-slot="file-upload-item"
      {...rest}
    />
  );
};

export const FileUploadItemPreview = (
  props: React.ComponentProps<typeof ArkFileUpload.ItemPreview>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkFileUpload.ItemPreview
      className={cn(
        'bg-background-neutral text-text-subtle flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md',
        '[&_svg]:size-4',
        className,
      )}
      data-slot="file-upload-item-preview"
      {...rest}
    />
  );
};

export const FileUploadItemPreviewImage = (
  props: React.ComponentProps<typeof ArkFileUpload.ItemPreviewImage>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkFileUpload.ItemPreviewImage
      className={cn(
        'aspect-square size-full rounded-[inherit] object-cover',
        className,
      )}
      data-slot="file-upload-item-preview-image"
      {...rest}
    />
  );
};

export const FileUploadItemName = (
  props: React.ComponentProps<typeof ArkFileUpload.ItemName>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkFileUpload.ItemName
      className={cn(
        'truncate text-sm font-medium',
        'min-w-0',
        'overflow-hidden',
        className,
      )}
      data-slot="file-upload-item-name"
      {...rest}
    />
  );
};

export const FileUploadItemSize = (
  props: React.ComponentProps<typeof ArkFileUpload.ItemSizeText>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkFileUpload.ItemSizeText
      className={cn('text-text-subtle text-xs', className)}
      data-slot="file-upload-item-size"
      {...rest}
    />
  );
};

export const FileUploadItemDeleteTrigger = (
  props: React.ComponentProps<typeof ArkFileUpload.ItemDeleteTrigger>,
) => (
  <ArkFileUpload.ItemDeleteTrigger
    data-slot="file-upload-item-delete-trigger"
    {...props}
  />
);

export const FileUploadClearTrigger = (
  props: React.ComponentProps<typeof ArkFileUpload.ClearTrigger>,
) => (
  <ArkFileUpload.ClearTrigger
    data-slot="file-upload-clear-trigger"
    {...props}
  />
);

export const FileUploadRootProvider = (
  props: React.ComponentProps<typeof ArkFileUpload.RootProvider>,
) => (
  <ArkFileUpload.RootProvider
    data-slot="file-upload-root-provider"
    {...props}
  />
);
