// Keep visible numbers and click-to-call targets together. No dynamic substitution.
export const officeLine = {phone: '(682) 615-6639', phoneHref: '+16826156639'};
export const facebookLine = {phone: '(817) 774-4053', phoneHref: '+18177744053'};

export const facebookLandingPaths = new Set([
  '/estimate-a',
  '/beat-the-leaves-15-off',
  '/fall-seamless-gutters-500-off',
  '/concrete-estimate',
  '/fencing-15-off',
]);

export function estimateLine(campaign: string) {
  return facebookLandingPaths.has('/' + campaign) ? facebookLine : officeLine;
}
