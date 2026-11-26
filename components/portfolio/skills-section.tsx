import type { CSSProperties } from 'react';
import { skillCategories } from '@/lib/skills-data';
import { SkillBadge } from './skill-badge';
import styles from './skills-section.module.css';

export function SkillsSection() {
  return (
    <section id="skills" className={`${styles.section} py-20 px-4 bg-background`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
            Skills &amp; Expertise
          </h2>
          <p className={styles.intro}>
            A practical toolkit for building, shipping, and maintaining modern web
            applications.
          </p>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((category, categoryIndex) => (
            <article
              key={category.title}
              className={styles.category}
              style={{ '--category-delay': `${categoryIndex * 90}ms` } as CSSProperties}
            >
              <div className={styles.categoryHeader}>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
              </div>

              <ul className={styles.skillGrid}>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBadge key={skill.name} skill={skill} index={skillIndex} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
