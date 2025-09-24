import React from 'react'
import styles from './Skills.module.css'
import { FaJs, FaReact, FaSass, FaNodeJs, FaGitAlt } from 'react-icons/fa6'

function Skills() {
  return (
    <div className={styles.skills_con}>
        <h3 className={styles.skills_title}>My Skill Set</h3>
        <ul className={styles.skills_list}>
            <li className={styles.skill_item}> <FaJs /></li>
            <li className={styles.skill_item}> <FaReact /></li>
            <li className={styles.skill_item}> <FaSass /></li>
            <li className={styles.skill_item}> <FaNodeJs /></li>
            <li className={styles.skill_item}> <FaGitAlt /></li>
        </ul>
    </div>
  )
}

export default Skills