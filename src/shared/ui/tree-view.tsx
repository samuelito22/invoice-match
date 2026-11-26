'use client';

import { ark } from '@ark-ui/react/factory';
import {
  TreeView as ArkTreeView,
  createTreeCollection as arkCreateTreeCollection,
  type TreeCollection as arkTreeCollection,
  useTreeViewContext as useArkTreeViewContext,
} from '@ark-ui/react/tree-view';
import {
  CheckIcon,
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  MinusIcon,
} from 'lucide-react';
import React from 'react';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

// The checkbox's styling, on Ark's node checkbox: no Checkbox file to install.
const treeViewCheckboxClassName =
  'border-border-input bg-background-input data-checked:bg-background-selected-bold data-checked:text-text-inverse data-checked:border-border-selected aria-invalid:aria-checked:border-border-selected aria-invalid:border-border-danger focus-visible:border-border-focused focus-visible:ring-border-focused flex size-4 items-center justify-center rounded-[4px] border-line transition-colors group-has-disabled/field:text-text-disabled focus-visible:ring-(length:--ds-border-width-focused) group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-border-input group-has-[:focus-visible]/field-label:data-checked:border-border-selected peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:text-text-disabled disabled:bg-background-disabled disabled:border-border-disabled';

export const useTreeView = useArkTreeViewContext;

export interface TreeNodeType<T = unknown> {
  children?: TreeNodeType<T>[] | undefined;
  expandedIcon?: React.JSX.ElementType | null;
  icon?: React.JSX.ElementType | null;
  id: string;
  name: string;
}

export const createTreeCollection = <T extends TreeNodeType>(
  options: Parameters<typeof arkCreateTreeCollection<T>>[0],
) =>
  arkCreateTreeCollection<T>({
    nodeToString: (node) => node.name,
    nodeToValue: (node) => node.id,
    ...options,
  });

export type TreeCollection = arkTreeCollection;

interface TreeViewContextProps {
  /**
   * Custom extension icons
   */
  fileIcons?: Record<string, React.JSX.ElementType | null>;
}

const TreeViewContext = React.createContext({} as TreeViewContextProps);

interface TreeViewProps
  extends ArkTreeView.RootComponentProps, TreeViewContextProps {}

export const TreeView: ArkTreeView.RootComponent<TreeViewProps> = (props) => {
  const {
    fileIcons,
    lazyMount = true,
    unmountOnExit = true,
    className,
    onExpandedChange,
    ...rest
  } = props;
  const [motion, setMotion] = React.useState(false);
  const handleExpandedChange = React.useCallback(
    (details: Parameters<NonNullable<typeof onExpandedChange>>[0]) => {
      setMotion(true);
      onExpandedChange?.(details);
    },
    [onExpandedChange],
  );

  return (
    <TreeViewContext.Provider value={{ fileIcons }}>
      <ArkTreeView.Root
        className={cn(
          'group/tree',
          '[--indentation:--spacing(4)] [--item-gap:--spacing(2)]',
          '[--padding-block:--spacing(1.5)] [--padding-inline:--spacing(3)]',
          '[--icon-size:--spacing(4)]',
          'w-full',
          'flex flex-col gap-2',
          'text-text-default',
          className,
        )}
        data-motion={motion ? '' : undefined}
        data-slot="tree-view"
        lazyMount={lazyMount}
        onExpandedChange={handleExpandedChange}
        unmountOnExit={unmountOnExit}
        {...rest}
      />
    </TreeViewContext.Provider>
  );
};

export const TreeViewLabel = (
  props: React.ComponentProps<typeof ArkTreeView.Label>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkTreeView.Label
      className={cn(
        'text-text-default text-sm font-medium select-none',
        className,
      )}
      data-slot="tree-view-label"
      {...rest}
    />
  );
};

export const TreeViewTree = (
  props: React.ComponentProps<typeof ArkTreeView.Tree>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkTreeView.Tree
      className={cn(
        'flex flex-col text-sm',
        '[&_svg]:size-(--icon-size) [&_svg]:shrink-0',
        className,
      )}
      data-slot="tree-view-tree"
      {...rest}
    />
  );
};

export interface NodeProviderProps<
  T extends TreeNodeType = TreeNodeType,
> extends ArkTreeView.NodeProviderProps<T> {}

export const TreeViewNode = <T extends TreeNodeType>(
  props: NodeProviderProps<T>,
) => <ArkTreeView.NodeProvider data-slot="tree-view-node" {...props} />;

export const TreeViewBranch = (
  props: React.ComponentProps<typeof ArkTreeView.Branch>,
) => (
  <ArkTreeView.Branch
    className={cn('relative')}
    data-slot="tree-view-branch"
    {...props}
  />
);

/**
 * Space on a row that holds a node checkbox toggles the checkbox, as Space
 * does on any checkbox. Ark UI keeps the checkbox out of the tab order and its
 * tree has no key for it (Space would select the row), so the row passes the
 * key on as a click. Enter still selects.
 */
const toggleNodeCheckbox = (event: React.KeyboardEvent<HTMLElement>) => {
  if (event.key !== ' ' || event.target !== event.currentTarget) {
    return;
  }
  const checkbox = event.currentTarget.querySelector<HTMLElement>(
    '[data-scope="tree-view"][data-part="node-checkbox"]',
  );
  if (!checkbox) {
    return;
  }
  event.preventDefault();
  checkbox.click();
};

const treeViewControlVariants = tv({
  base: [
    'peer',
    'relative my-px',
    'flex items-center gap-(--item-gap)',
    'min-h-8 w-full',
    'py-(--padding-block) ps-[calc(var(--padding-inline)+var(--indentation)*(var(--depth)-1)+var(--icon-size)*(var(--depth)-1)*0.5)] pe-(--padding-inline)',
    'bg-transparent',
    'select-none text-start font-inherit text-text-subtle',
    'rounded-md border-none',
    'cursor-pointer',
    'hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed',
    'outline-none focus-visible:outline-2 focus-visible:outline-border-focused focus-visible:-outline-offset-2',
    'data-selected:bg-background-selected data-selected:text-text-selected data-selected:hover:bg-background-selected-hovered data-selected:active:bg-background-selected-pressed',
    'data-focus:bg-background-neutral-subtle-hovered data-focus:text-text-default',
    'data-disabled:text-text-disabled data-disabled:grayscale',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
});

interface TreeViewBranchItemProps
  extends
    React.ComponentProps<typeof ArkTreeView.BranchControl>,
    Pick<TreeViewBranchTitleProps, 'icon' | 'expandedIcon'> {}

export const TreeViewBranchItem = (props: TreeViewBranchItemProps) => {
  const { icon, expandedIcon, className, children, onKeyDown, ...rest } = props;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (!event.defaultPrevented) {
      toggleNodeCheckbox(event);
    }
  };

  return (
    <ArkTreeView.BranchControl
      className={cn(treeViewControlVariants(), className)}
      data-slot="tree-view-branch-control"
      onKeyDown={handleKeyDown}
      {...rest}
    >
      <TreeViewBranchIndicator />
      <TreeViewBranchTitle expandedIcon={expandedIcon} icon={icon}>
        {children}
      </TreeViewBranchTitle>
    </ArkTreeView.BranchControl>
  );
};

interface TreeViewBranchTitleProps extends React.ComponentProps<
  typeof ArkTreeView.BranchText
> {
  /**
   * Custom expanded icon
   *
   * @default <FolderOpenIcon />
   */
  expandedIcon?: React.JSX.ElementType | null;
  /**
   * Custom icon
   *
   * @default <FolderIcon />
   */
  icon?: React.JSX.ElementType | null;
}

const TreeViewBranchTitle = (props: TreeViewBranchTitleProps) => {
  const {
    icon: Icon,
    expandedIcon: ExpandedIcon,
    className,
    children,
    ...rest
  } = props;

  return (
    <ArkTreeView.NodeContext>
      {(nodeState) => (
        <>
          {nodeState.renaming ? (
            <TreeViewNodeInput />
          ) : (
            <ArkTreeView.BranchText
              className={cn(
                'flex flex-1 items-center gap-(--item-gap)',
                'overflow-hidden text-ellipsis whitespace-nowrap',
                className,
              )}
              data-slot="tree-view-branch-title"
              {...rest}
            >
              {Icon !== null && !nodeState.expanded && (
                <TreeViewItemIcon>
                  {Icon ? <Icon /> : <FolderIcon />}
                </TreeViewItemIcon>
              )}
              {ExpandedIcon !== null && nodeState.expanded && (
                <TreeViewItemIcon>
                  {ExpandedIcon ? <ExpandedIcon /> : <FolderOpenIcon />}
                </TreeViewItemIcon>
              )}
              {children}
            </ArkTreeView.BranchText>
          )}
        </>
      )}
    </ArkTreeView.NodeContext>
  );
};

export const TreeViewBranchIndicator = (
  props: React.ComponentProps<typeof ArkTreeView.BranchIndicator>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkTreeView.BranchIndicator
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        'text-text-subtle',
        'origin-center transition-transform duration-150',
        'data-[state=open]:rotate-90',
        '[&_svg]:size-3.5 [&_svg]:shrink-0',
        'motion-reduce:transition-none!',
        className,
      )}
      data-slot="tree-view-branch-indicator"
      {...rest}
    >
      <ChevronRightIcon />
    </ArkTreeView.BranchIndicator>
  );
};

export const TreeViewBranchContent = (
  props: React.ComponentProps<typeof ArkTreeView.BranchContent>,
) => {
  const { className, children, ...rest } = props;

  return (
    <ArkTreeView.BranchContent
      className={cn(
        'relative overflow-hidden',
        'group-data-[motion]/tree:data-[state=open]:animate-[expand_150ms_ease-out]',
        'group-data-[motion]/tree:data-[state=closed]:animate-[collapse_150ms_ease-out]',
        'motion-reduce:animate-none!',
        className,
      )}
      data-slot="tree-view-branch-content"
      {...rest}
    >
      <TreeViewBranchIndentGuide />

      {children}
    </ArkTreeView.BranchContent>
  );
};

const TreeViewBranchIndentGuide = (
  props: React.ComponentProps<typeof ArkTreeView.BranchIndentGuide>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkTreeView.BranchIndentGuide
      className={cn(
        'absolute z-1',
        'h-full w-px',
        'bg-border-default',
        'inset-s-[calc(var(--padding-inline)+var(--indentation)*(var(--depth)-1)+var(--icon-size)*0.5*var(--depth))]',
        'pointer-events-none',
        className,
      )}
      data-slot="tree-view-branch-indent-guide"
      {...rest}
    />
  );
};

export const TreeViewContent = (
  props: React.ComponentProps<typeof ArkTreeView.Item>,
) => {
  const { className, onKeyDown, ...rest } = props;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (!event.defaultPrevented) {
      toggleNodeCheckbox(event);
    }
  };

  return (
    <ArkTreeView.Item
      className={cn(treeViewControlVariants(), className)}
      data-slot="tree-view-item"
      onKeyDown={handleKeyDown}
      {...rest}
    />
  );
};

interface TreeViewItemProps extends React.ComponentProps<
  typeof TreeViewItemTitle
> {
  /**
   * Custom file icon
   *
   * @default <FileIcon />
   */
  icon?: React.JSX.ElementType;
}

export const TreeViewItem = (props: TreeViewItemProps) => {
  const { icon: Icon = FileIcon, className, children, ...rest } = props;

  const { fileIcons } = useTreeViewContext();

  // An extension the map leaves out gets the item's `icon`; one it maps to
  // `null` gets no icon.
  const getFileIcon = (value: string): React.JSX.ElementType | null => {
    const extension = getFileExtension(value);
    const resolved = extension ? fileIcons?.[extension] : undefined;
    return resolved === undefined ? Icon : resolved;
  };

  return (
    <ArkTreeView.NodeContext>
      {(nodeState) => {
        const ResolvedIcon = getFileIcon(nodeState.value);

        return (
          <>
            {ResolvedIcon && (
              <TreeViewItemIcon>
                <ResolvedIcon />
              </TreeViewItemIcon>
            )}

            {nodeState.renaming ? (
              <TreeViewNodeInput />
            ) : (
              <TreeViewItemTitle className={className} {...rest}>
                {children}
              </TreeViewItemTitle>
            )}
          </>
        );
      }}
    </ArkTreeView.NodeContext>
  );
};

const TreeViewItemIcon = (props: React.ComponentProps<typeof ark.span>) => {
  const { className, ...rest } = props;

  return (
    <ark.span
      className={cn(
        'in-[[data-slot=tree-view-item]:has([data-slot=tree-view-checkbox])]:hidden',
        className,
      )}
      data-slot="tree-view-item-icon"
      {...rest}
    />
  );
};

const TreeViewItemTitle = (
  props: React.ComponentProps<typeof ArkTreeView.ItemText>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkTreeView.ItemText
      className={cn(
        'flex flex-1 items-center gap-(--item-gap)',
        'text-ellipsis whitespace-nowrap',
        'overflow-hidden',
        className,
      )}
      data-slot="tree-view-item-title"
      {...rest}
    />
  );
};

export const TreeViewCheckbox = (
  props: React.ComponentProps<typeof ArkTreeView.NodeCheckbox>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkTreeView.NodeCheckbox
      className={cn(treeViewCheckboxClassName, '[&_svg]:size-3!', className)}
      data-slot="tree-view-checkbox"
      {...rest}
    >
      <ArkTreeView.NodeCheckboxIndicator indeterminate={<MinusIcon />}>
        <CheckIcon />
      </ArkTreeView.NodeCheckboxIndicator>
    </ArkTreeView.NodeCheckbox>
  );
};

const TreeViewNodeInput = (
  props: React.ComponentProps<typeof ArkTreeView.NodeRenameInput>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkTreeView.NodeRenameInput
      className={cn(
        'h-full min-w-0',
        'flex-1',
        '-my-px px-2 py-0',
        'text-sm',
        'border-border-selected bg-surface-overlay text-text-default',
        'border-line rounded-md',
        'selection:bg-background-selected selection:text-text-default',
        'focus-visible:border-border-selected focus-visible:ring-border-focused outline-none focus-visible:ring-(length:--ds-border-width-focused)',
        className,
      )}
      data-slot="tree-view-node-rename-input"
      {...rest}
    />
  );
};

const useTreeViewContext = () => {
  const context = React.useContext(TreeViewContext);

  if (!context) {
    throw new Error(
      'useTreeViewContext must be used within a TreeViewProvider',
    );
  }

  return context;
};

type CreateFileIconsArgs = Record<`.${string}`, React.JSX.ElementType | null>;

export const createFileIcons = (args: CreateFileIconsArgs) => ({ ...args });

const getFileExtension = (file: string) => {
  const name = file.includes('.')
    ? file.split('.').at(-1)?.toLowerCase()
    : null;

  return name ? `.${name}` : null;
};
