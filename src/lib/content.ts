// Loads the editable content in /content. You shouldn't need to touch this file.
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const root = path.resolve(process.cwd(), 'content');
const load = <T>(file: string): T =>
  yaml.load(fs.readFileSync(path.join(root, file), 'utf8')) as T;

export interface Profile {
  name: string; location: string; now: string; headline: string; rotating: string[];
  intro: string; email: string; resumePdf?: string;
  impact: { value: number; prefix?: string; suffix?: string; label: string }[];
  links: { label: string; url: string }[];
}
export interface Role {
  company: string; client?: string; team?: string; title: string; previously?: string;
  start: string; end: string; location?: string; placeholder?: boolean; summary: string;
  impact: string[]; detail: string[]; stack: string[];
}
export interface SkillGroup { group: string; items: string[] }
export interface Edu { title: string; org: string; year: string }
export interface Pipeline { title: string; caption: string; stages: { name: string; tech: string; note: string }[] }

export const profile = () => load<Profile>('profile.yaml');
export const experience = () => load<Role[]>('experience.yaml');
export const skills = () => load<SkillGroup[]>('skills.yaml');
export const education = () => load<Edu[]>('education.yaml');
export const pipeline = () => load<Pipeline>('pipeline.yaml');

/** Turns **bold** into <strong> and escapes everything else. */
export function inline(s: string): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
