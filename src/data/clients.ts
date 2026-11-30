// Placeholder grouping. SPC will supply the official sector-wise client list.
export type ClientSector = { name: string; clients: string[] };

export const clientSectors: ClientSector[] = [
  { name: 'Corporate & Industrial', clients: ['ArcelorMittal', 'Welspun', 'Kawasaki', 'Voltas Limited', 'Jubilant', 'ORIX', 'Visteon', 'Bajaj Industries', 'GVK Pharma', "Bakson's"] },
  { name: 'Government & Public Sector', clients: ['SIDBI', 'PHFI', 'FISME'] },
  { name: 'Social Impact', clients: ['UNICEF', 'DFID', 'UNFPA', 'Save the Children', 'World Vision', 'CRY', 'IDEI'] },
];

export const featuredClients = ['UNICEF', 'ArcelorMittal', 'DFID', 'Welspun', 'UNFPA', 'Kawasaki', 'Save the Children', 'SIDBI', 'Voltas Limited', 'World Vision'];
