import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { CTA } from "../components";
import {
  achievements,
  certifications,
  coreConcepts,
  education,
  experiences,
  leadership,
  skillGroups,
} from "../constants";

import "react-vertical-timeline-component/style.min.css";

// Short text shown on a skill tile when there is no logo for it.
const initials = (name) =>
  name
    .replace(/[^A-Za-z0-9+ ]/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const SkillTile = ({ skill }) => (
  <div className='flex flex-col items-center gap-2 w-20'>
    <div className='block-container w-20 h-20'>
      <div className='btn-back rounded-xl' />
      <div className='btn-front rounded-xl flex justify-center items-center'>
        {skill.imageUrl ? (
          <img
            src={skill.imageUrl}
            alt={skill.name}
            className='w-1/2 h-1/2 object-contain'
          />
        ) : (
          <span className='font-poppins font-semibold text-xl blue-gradient_text'>
            {initials(skill.name)}
          </span>
        )}
      </div>
    </div>
    <span className='text-xs text-slate-500 text-center leading-tight'>
      {skill.name}
    </span>
  </div>
);

const About = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Hello, I'm{" "}
        <span className='blue-gradient_text font-semibold drop-shadow'>
          {" "}
          Sarabjeet Singh
        </span>{" "}
        👋
      </h1>

      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>
          I'm a B.Tech Computer Science and Design student at IIIT Delhi
          (2023 - 2027) who enjoys building backend systems, AI applications
          and full-stack products. I'm currently an undergraduate researcher at
          the MicroBiome Informatics Lab, working on MiFRiX, a distributed
          microbiome risk assessment platform.
        </p>
        <p>
          I was selected for Amazon ML Summer School 2026 (3,000 of 134,421
          applicants) and ranked in the top 10% of individual participants at
          the Goldman Sachs India Hackathon 2026.
        </p>
      </div>

      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text'>Education</h3>
        <div className='mt-8 flex flex-col gap-8'>
          {education.map((item) => (
            <div key={item.school}>
              <div className='flex flex-wrap justify-between gap-x-4'>
                <h4 className='font-poppins font-semibold text-lg text-black-500'>
                  {item.school}
                </h4>
                <span className='text-slate-500 text-sm'>{item.date}</span>
              </div>
              <p className='text-black-500 font-medium'>
                {item.degree} · {item.location}
              </p>
              <ul className='mt-2 list-disc ml-5 space-y-1 text-slate-500 text-sm'>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text'>My Skills</h3>

        {skillGroups.map((group) => (
          <div key={group.title} className='mt-10'>
            <h4 className='font-poppins font-semibold text-black-500'>
              {group.title}
            </h4>
            <div className='mt-6 flex flex-wrap gap-x-10 gap-y-8'>
              {group.skills.map((skill) => (
                <SkillTile skill={skill} key={skill.name} />
              ))}
            </div>
          </div>
        ))}

        <div className='mt-10'>
          <h4 className='font-poppins font-semibold text-black-500'>
            Core Concepts
          </h4>
          <div className='mt-4 flex flex-wrap gap-2'>
            {coreConcepts.map((concept) => (
              <span
                key={concept}
                className='px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm'
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className='py-16'>
        <h3 className='subhead-text'>Work Experience.</h3>
        <div className='mt-5 flex flex-col gap-3 text-slate-500'>
          <p>
            I've worked across research, industry and campus teams, building
            backend services, data pipelines and websites that real people use.
          </p>
        </div>

        <div className='mt-12 flex'>
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                iconStyle={{ background: experience.iconBg, overflow: "hidden" }}
                icon={
                  <div className='flex justify-center items-center w-full h-full'>
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className='object-contain'
                      style={{
                        width: experience.iconSize || "60%",
                        height: experience.iconSize || "60%",
                      }}
                    />
                  </div>
                }
                contentStyle={{
                  borderBottom: "8px",
                  borderStyle: "solid",
                  borderBottomColor: experience.iconBg,
                  boxShadow: "none",
                }}
              >
                <div>
                  <h3 className='text-black text-xl font-poppins font-semibold'>
                    {experience.title}
                  </h3>
                  <p
                    className='text-black-500 font-medium text-base'
                    style={{ margin: 0 }}
                  >
                    {experience.company_name}
                  </p>
                </div>

                <ul className='my-5 list-disc ml-5 space-y-2'>
                  {experience.points.map((point, index) => (
                    <li
                      key={`experience-point-${index}`}
                      className='text-black-500/50 font-normal pl-1 text-sm'
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <div className='py-10 grid md:grid-cols-2 gap-12'>
        <div>
          <h3 className='subhead-text'>Achievements</h3>
          <ul className='mt-6 list-disc ml-5 space-y-3 text-slate-500'>
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className='subhead-text'>Certifications</h3>
          <ul className='mt-6 space-y-4'>
            {certifications.map((cert) => (
              <li key={cert.name}>
                <a
                  href={cert.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-blue-600 hover:underline'
                >
                  {cert.name}
                </a>
                <p className='text-slate-500 text-sm'>{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className='py-10'>
        <h3 className='subhead-text'>Leadership & Activities</h3>
        <ul className='mt-6 space-y-4'>
          {leadership.map((item) => (
            <li
              key={`${item.role}-${item.org}`}
              className='flex flex-wrap justify-between gap-x-4'
            >
              <span>
                <span className='font-semibold text-black-500'>{item.role}</span>
                <span className='text-slate-500'> · {item.org}</span>
              </span>
              <span className='text-slate-500 text-sm'>{item.date}</span>
            </li>
          ))}
        </ul>
      </div>

      <hr className='border-slate-200' />

      <CTA />
    </section>
  );
};

export default About;
