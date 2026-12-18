'use client';
import {usePreviewDarkMode} from '@/components/examples/use-preview-dark-mode';
import {Button, Switch} from '@hbuesing/ui-library';
import styles from './home.module.css';
import {useState} from 'react';

export function ComponentPreview() {
  const dark = usePreviewDarkMode();
  const [digest, setDigest] = useState(true);
  const [releases, setReleases] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section className={styles.stage} aria-labelledby="preview-title">
      <form className={styles.preview} onSubmit={(event) => {
        event.preventDefault();
        setSaved(true);
      }}>
        <header className={styles.previewHeader}>
          <p>Live component preview</p>
          <h2 id="preview-title">Notifications</h2>
        </header>

        <div className={styles.setting}>
          <div>
            <label htmlFor="preview-digest">Weekly digest</label>
            <p id="preview-digest-description">A summary of recent activity.</p>
          </div>
          
          <Switch
            role="switch"
            id="preview-digest"
            aria-describedby="preview-digest-description"
            checked={digest}
            dark={dark}
            onChange={(event) => {
              setDigest(event.target.checked);
              setSaved(false);
            }}
          />
        </div>

        <div className={styles.setting}>
          <div>
            <label htmlFor="preview-releases">Product updates</label>
            <p id="preview-releases-description">News about new releases.</p>
          </div>
          
          <Switch
            role="switch"
            id="preview-releases"
            aria-describedby="preview-releases-description"
            checked={releases}
            dark={dark}
            onChange={(event) => {
              setReleases(event.target.checked);
              setSaved(false);
            }}
          />
        </div>

        <div className={styles.previewFooter}>
          <span role="status">{saved ? 'Saved for this preview' : ''}</span>
          
          <Button type="submit" variant="filled" size="small" dark={dark}>
            Save preferences
          </Button>
        </div>
      </form>
    </section>
  );
}
