import {
  SupportResponse,
  SupportsFormatedList,
} from '@/schemas/supportSchemas';

export const formatSupports = (
  response: SupportResponse,
): SupportsFormatedList => {
  const { supportOrgs, next } = response;

  const supports = supportOrgs.map(supportOrg => {
    const [urlSlug] = supportOrg.url.split('/').slice(-1);
    return {
      id: supportOrg.id,
      location: 'Online provider, no travel required',
      name: supportOrg.name,
      services: createServices(supportOrg.services),
      urlSlug: urlSlug,
      providerType: 'teleProvider',
    };
  });

  return {
    state: 'National',
    stateName: 'National',
    next,
    supports: clinics,
  };
};
