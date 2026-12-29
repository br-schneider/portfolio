import { type ArticleWithSlug } from '@/lib/articles'
import { pages } from '@/lib/pages'
import {
  career,
  personalProjects,
  profile,
  profileDescription,
} from '@/lib/profile'
import { toolGroups } from '@/lib/tools'

function siteLink(path: string) {
  return new URL(path, profile.siteUrl).href
}

export function renderLlmDocument(articles: ArticleWithSlug[], full = false) {
  const sections = [
    `# ${profile.name}\n\n> ${profileDescription}`,
    `This is ${profile.name}'s personal website. His current role is ${profile.title} at [${profile.company.name}](${profile.company.url}). Articles are dated and may discuss earlier roles; the current profile and work history reflect his present role.`,
    `## Profile and site\n\n- [Home](${siteLink('/')}): Current introduction and work history.\n${pages.map((page) => `- [${page.label}](${siteLink(page.path)}): ${page.description}`).join('\n')}\n- [Expanded profile](${siteLink('/llms-full.txt')}): Career history, project descriptions, tools, and the writing index.`,
    `## Reading the site\n\nRequest a page with the HTTP header \`Accept: text/markdown\` to receive its text content as Markdown. The same URL without that header returns the normal web page.\n\n- [RSS feed](${siteLink('/feed.xml')})\n- [Sitemap](${siteLink('/sitemap.xml')})`,
  ]

  if (full) {
    sections.push(
      `## Work history\n\n${career.map((role) => `- ${role.company}: ${role.title}, ${role.start} to ${role.end.toLowerCase()}.\n${role.highlights.map((highlight) => `  - ${highlight}`).join('\n')}`).join('\n')}\n\nThe same history is available as a [PDF resume](${siteLink('/brett_schneider_resume.pdf')}).`,
      `## Personal software\n\n${personalProjects.map((project) => `### [${project.name}](${project.href})\n\n${project.description}`).join('\n\n')}`,
      `## Tools\n\n${toolGroups.map((group) => `### ${group.title}\n\n${group.tools.map((tool) => `- [${tool.name}](${tool.href}): ${tool.description}`).join('\n')}`).join('\n\n')}`,
      `## Public profiles\n\n- [GitHub](${profile.socials.github})\n- [LinkedIn](${profile.socials.linkedin})\n- [X](${profile.socials.x})`,
    )
  }

  sections.push(
    `## Writing\n\n${articles.map((article) => `- [${article.title}](${siteLink(`/articles/${article.slug}`)}) (${article.date}): ${article.description}`).join('\n')}`,
  )

  return `${sections.join('\n\n')}\n`
}
