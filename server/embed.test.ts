import assert from 'node:assert/strict';
import test from 'node:test';
import { toEmbed } from './embed.ts';

const src = (input: string) => toEmbed(input).match(/src="([^"]+)"/)?.[1];

test('turns links into iframes', () => {
  assert.equal(src('https://www.instagram.com/reel/C1a_b-2/?igsh=x'), 'https://www.instagram.com/reel/C1a_b-2/embed');
  assert.equal(src('https://www.instagram.com/reels/C1a_b-2/'), 'https://www.instagram.com/reel/C1a_b-2/embed');
  assert.equal(src('https://www.instagram.com/azharehmad/p/XyZ/'), 'https://www.instagram.com/p/XyZ/embed');
  assert.equal(src('https://youtu.be/n_-fJrCDdiI?si=abc'), 'https://www.youtube.com/embed/n_-fJrCDdiI');
  assert.equal(src('https://www.youtube.com/watch?app=desktop&v=n_-fJrCDdiI'), 'https://www.youtube.com/embed/n_-fJrCDdiI');
  assert.equal(src('https://youtube.com/shorts/3KME_SgeWJE'), 'https://www.youtube.com/embed/3KME_SgeWJE');
});

test("reads the link inside Instagram's embed snippet", () => {
  assert.equal(
    src('<blockquote data-instgrm-permalink="https://www.instagram.com/reel/AbC/?utm_source=ig_embed"></blockquote><script></script>'),
    'https://www.instagram.com/reel/AbC/embed'
  );
});

test('leaves iframes and unknown input alone', () => {
  const iframe = '<iframe src="https://player.vimeo.com/video/1"></iframe>';
  assert.equal(toEmbed(` ${iframe} `), iframe);
  assert.equal(toEmbed('something else'), 'something else');
});
