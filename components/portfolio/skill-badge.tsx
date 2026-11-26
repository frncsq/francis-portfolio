import type { CSSProperties } from 'react';
import type { Skill } from '@/lib/skills-data';
import styles from './skills-section.module.css';

interface SkillBadgeProps {
  skill: Skill;
  index: number;
}

export function SkillBadge({ skill, index }: SkillBadgeProps) {
  return (
    <li
      className={styles.badge}
      style={
        {
          '--skill-delay': `${index * 45}ms`,
          '--icon-color': skill.color,
          '--icon-color-dark': skill.darkColor,
        } as CSSProperties
      }
    >
      <span className={styles.iconWrap} aria-hidden="true">
        <svg
          className={styles.icon}
          viewBox={skill.viewBox}
          fill="currentColor"
          focusable="false"
        >
          <path
            d={skill.path}
            fillRule={skill.fillRule}
            clipRule={skill.fillRule}
          />
        </svg>
      </span>
      <span className={styles.name}>{skill.name}</span>
    </li>
  );
}
