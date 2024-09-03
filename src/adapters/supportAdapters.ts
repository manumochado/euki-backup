import { API_URL, HEADERS } from '@/lib/constants/envConstants';

import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

import {
  SupportResponse,
  SupportsFormatedList,
} from '@/schemas/supportSchemas';
import { KeyValueType } from '@/schemas/commonShemas';

import { formatSupports } from '@/lib/utils/supportsUtils';
import { convertToQuery } from '@/lib/utils/stringUtils';

export function useGetSupports(payload: KeyValueType) {
  return useQuery({
    queryKey: ['getSupports', payload],
    queryFn: GetSupports,
  });
}
export async function GetSupports(
  context: QueryFunctionContext<['getSupports', KeyValueType]>,
): Promise<SupportsFormatedList> {
  const [, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/support-orgs${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });

  console.log(response.json());
  // const jsonResponse = (await response.json()) as SupportResponse;
  const jsonResponse = mockSupportOrgs as SupportResponse;
  const formatedResponse = formatSupports(jsonResponse);
  return formatedResponse;
}

//
//
//
//
//
const mockSupportOrgs = {
  supportOrgs: [
    {
      id: 'recdnSMMqRUTnUyv4',
      aka: 'ACCESS RJ',
      name: 'ACCESS REPRODUCTIVE JUSTICE',
      regions: ['California'],
      website: 'https://accessrj.org/',
      url: 'https://www.ineedana.com/org/access-reproductive-justice-recMHylm3iWjMhr3G',
      reach: 'State',
      eligibility:
        'Access Reproductive Justice supports people living in, traveling to, or traveling out of California. Scheduling an appointment before calling this organization is recommended if possible.\n\nSpanish line: (888) 442-2237',
      helplinePhone: '(800) 376-4636',
      lastModified: '2023-08-23T22:24:18.000Z',
      intakeForm: 'https://accessrj.org/access-rj-online-request-form/',
      status: {
        closure: 'paused',
        display: 'This organization has paused services indefinitely',
        preview: 'Services paused',
      },
      services: [
        {
          id: 'recegHfbN6XF0Cdh6',
          key: 'localTransportation',
          label: 'Local transit - travel within a city or less than 40 miles',
          category: 'localTransportation',
          icon: '/service-icons/service-local-transportation.svg',
          subservices: [
            {
              modelName: 'SelectOption',
              id: 'rec9CG4Ghn9SwHUVn',
              key: 'volunteerDriversSubservice',
              label: 'Volunteer drivers',
              category: ['localTransportation'],
              optionType: 'subservice',
              active: true,
              hideOnCard: false,
              hideOnForm: false,
              listingOrder: 0,
            },
          ],
          hideOnCard: false,
          isOrgType: false,
          listingOrder: 2,
        },
      ],
    },
    {
      id: 'recXYZ123ABC456',
      aka: 'HELP TX',
      name: 'HELP FOR TEXAS',
      regions: ['Texas', 'Oklahoma', 'New Mexico'],
      website: 'https://helpfortexas.org/',
      url: 'https://www.ineedana.com/org/help-for-texas-xyz123abc456',
      reach: 'Regional',
      eligibility:
        'Help For Texas provides assistance to people residing in or traveling within Texas, Oklahoma, and New Mexico. It is advisable to contact them in advance to confirm availability.\n\nSpanish line: (888) 555-1234',
      helplinePhone: '(800) 555-6789',
      lastModified: '2024-09-01T15:00:00.000Z',
      intakeForm: 'https://helpfortexas.org/request-form/',
      status: {
        closure: 'active',
        display: 'Services are currently available',
        preview: 'Services available',
      },
      services: [
        {
          id: 'recABC123XYZ456',
          key: 'longDistanceTransportation',
          label: 'Long distance travel - over 40 miles',
          category: 'longDistanceTransportation',
          icon: '/service-icons/service-long-distance-transportation.svg',
          subservices: [
            {
              modelName: 'SelectOption',
              id: 'rec456ABC789XYZ',
              key: 'busTicketsSubservice',
              label: 'Bus tickets',
              category: ['longDistanceTransportation'],
              optionType: 'subservice',
              active: true,
              hideOnCard: false,
              hideOnForm: false,
              listingOrder: 0,
            },
            {
              modelName: 'SelectOption',
              id: 'rec789XYZ456ABC',
              key: 'trainTicketsSubservice',
              label: 'Train tickets',
              category: ['longDistanceTransportation'],
              optionType: 'subservice',
              active: true,
              hideOnCard: false,
              hideOnForm: false,
              listingOrder: 1,
            },
          ],
          hideOnCard: false,
          isOrgType: false,
          listingOrder: 1,
        },
      ],
    },
  ],
  next: 'https://www.ineedana.com/api/v2/providers?location=paris%2C+tx&orderBy=distance&locale=en-US&ref=recukQl3GIAddWvDl',
};
