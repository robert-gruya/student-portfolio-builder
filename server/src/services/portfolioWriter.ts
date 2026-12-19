import { prisma } from '../lib/prisma.js';

function toProfileData(profile) {
  return {
    fullName: profile.fullName,
    headline: profile.headline,
    bio: profile.bio,
    email: profile.email,
    location: profile.location,
    photoUrl: profile.photoUrl
  };
}

export async function replacePortfolio(portfolio) {
  return prisma.$transaction(async (tx) => {
    await tx.profile.deleteMany();

    return tx.profile.create({
      data: {
        ...toProfileData(portfolio.profile),
        theme: {
          create: {
            palette: portfolio.theme.palette,
            font: portfolio.theme.font
          }
        },
        skills: {
          create: portfolio.skills.map((skill, index) => ({
            name: skill.name,
            level: skill.level,
            position: index
          }))
        },
        education: {
          create: portfolio.education.map((entry, index) => ({
            institution: entry.institution,
            field: entry.field,
            startYear: entry.startYear,
            endYear: entry.endYear,
            description: entry.description,
            position: index
          }))
        },
        projects: {
          create: portfolio.projects.map((project, index) => ({
            title: project.title,
            description: project.description,
            technologies: project.technologies,
            liveUrl: project.liveUrl,
            repoUrl: project.repoUrl,
            position: index
          }))
        },
        links: {
          create: portfolio.links.map((link, index) => ({
            label: link.label,
            url: link.url,
            position: index
          }))
        }
      }
    });
  });
}