import { getCheckItUrl, toolUrl, type ToolEntry } from './content';

interface CollectionJsonLdOptions {
  title: string;
  description: string;
  path: string;
  tools: ToolEntry[];
  base?: string | URL;
}

export function collectionJsonLd({
  title,
  description,
  path,
  tools,
  base,
}: CollectionJsonLdOptions) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: new URL(path, base).toString(),
    numberOfItems: tools.length,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: tools.length,
      itemListElement: tools.slice(0, 50).map((tool, index) => {
        const checkItUrl = getCheckItUrl(tool);
        return {
          '@type': 'ListItem',
          position: index + 1,
          url: new URL(toolUrl(tool), base).toString(),
          item: {
            '@type': 'SoftwareApplication',
            name: tool.data.title,
            description: tool.data.description,
            image: new URL(tool.data.logo, base).toString(),
            applicationCategory: tool.data.category,
            url: new URL(toolUrl(tool), base).toString(),
            ...(checkItUrl ? { sameAs: [checkItUrl] } : {}),
          },
        };
      }),
    },
  };
}
