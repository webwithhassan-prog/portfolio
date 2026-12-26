// The page is already there as HTML; this brings it to life.
import { hydrateRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import './set.css';
import './page.css';
import './point.css';
import Site from './Site.jsx';
import { keepTyped } from './draft';

const root = document.getElementById('root');
keepTyped(root.querySelector('.paper'));
hydrateRoot(root, <Site page={root.dataset.page} />);
inject();
injectSpeedInsights();
