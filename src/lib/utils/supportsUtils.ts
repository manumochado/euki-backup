import {
  SupportFormated,
  SupportResponse,
  SupportsFormatedList,
} from '@/schemas/supportSchemas';

const createServices = (services: any) => {
  return Object.entries(services)
    .filter(([, value]) => value === true)
    .map(([key]) => key);
};

export const formatSupports = (
  response: SupportResponse,
): SupportsFormatedList => {
  const { supportOrgs, next } = response;

  const supports: SupportFormated[] = supportOrgs.map(supportOrg => {
    const [urlSlug] = supportOrg.url.split('/').slice(-1);
    return {
      id: supportOrg.id,
      regions: supportOrg.regions,
      name: supportOrg.name,
      services: createServices(supportOrg.services),
      urlSlug: urlSlug,
    };
  });

  return [
    {
      state: 'National',
      stateName: 'National',
      next: next,
      supports: supports,
    },
  ];
};
