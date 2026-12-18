import {CodeBlock, Pre} from 'fumadocs-ui/components/codeblock';
import {docsRoute, gettingStartedRoute} from '@/lib/shared';
import {ComponentPreview} from './component-preview';
import styles from './home.module.css';
import Link from 'next/link';

const sections = [
  {
    title: 'Forms & inputs',
    description: 'Buttons, text fields, switches, and selection controls.',
    fragment: 'inputs',
    symbol: 'Aa',
  },
  {
    title: 'Feedback',
    description: 'Dialogs, toasts, progress indicators, and skeletons.',
    fragment: 'feedback',
    symbol: '!',
  },
  {
    title: 'Data Display',
    description: 'Accordions, expandable details, and tags.',
    fragment: 'data-display',
    symbol: '\u25a4',
  },
  {
    title: 'Navigation',
    description: 'Breadcrumbs, menus, and pagination for growing interfaces.',
    fragment: 'navigation',
    symbol: '\u2194',
  },
];

export default function HomePage() {
  const componentsRoute = docsRoute + '/components';

  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.intro}>
          <h1 id="home-title">
            Build React UIs <span>with less boilerplate.</span>
          </h1>
          
          <p>Reusable components for React 19, with live examples and the code to make them your own.</p>

          <div className={styles.actions}>
            <Link href={gettingStartedRoute} className={styles.primary}>
              Get started <span aria-hidden="true">&rarr;</span>
            </Link>
            
            <Link href={componentsRoute} className={styles.secondary}>
              Browse components
            </Link>
          </div>

          <CodeBlock className={styles.command}>
            <Pre className={styles.commandText}><code>npm install @hbuesing/ui-library</code></Pre>
          </CodeBlock>
        </div>

        <ComponentPreview/>
      </section>

      <section className={styles.explore} aria-labelledby="explore-title">
        <h2 id="explore-title">Explore the library</h2>
        
        <div className={styles.sections}>
          {sections.map(({title, description, fragment, symbol}) => (
            <Link key={fragment} href={componentsRoute + '#' + fragment} className={styles.sectionLink}>
              <span className={styles.symbol} aria-hidden="true">{symbol}</span>
              
              <h3>{title}</h3>
              
              <p>{description}</p>
              
              <span className={styles.arrow} aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
