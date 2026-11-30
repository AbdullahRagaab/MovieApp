import { useEffect } from 'react';

const SITE = 'Filmorama';

/** Set the browser tab title. Pass nothing (or a falsy value) for the site name alone. */
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
  }, [title]);
};
