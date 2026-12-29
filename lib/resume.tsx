import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer'
import { Fragment } from 'react'
import path from 'node:path'

import { career, education, profile, summary } from '@/lib/profile'

Font.register({
  family: 'Frank Ruhl Libre',
  fonts: [400, 500, 700].map((fontWeight) => ({
    src: path.join(
      process.cwd(),
      `assets/fonts/frank-ruhl-libre-${fontWeight}.ttf`,
    ),
    fontWeight,
  })),
})
Font.registerHyphenationCallback((word) => [word])

const styles = StyleSheet.create({
  page: {
    paddingVertical: 30,
    paddingHorizontal: 36,
    fontFamily: 'Frank Ruhl Libre',
    fontSize: 10.5,
    lineHeight: 1.3,
    fontFeatureSettings: { kern: 0 },
    color: '#000000',
  },
  name: { fontSize: 19, fontWeight: 700, textAlign: 'center', lineHeight: 1.2 },
  title: { fontSize: 11.5, textAlign: 'center', marginTop: 4 },
  heading: {
    marginTop: 9,
    marginBottom: 2,
    fontWeight: 700,
    letterSpacing: 0.9,
  },
  role: { marginBottom: 5 },
  roleTitle: { fontWeight: 500, marginBottom: 1 },
  highlight: { flexDirection: 'row' },
  bullet: { width: 11 },
  highlightText: { flex: 1 },
  contact: { marginTop: 10, textAlign: 'center' },
  link: { color: '#000000', textDecoration: 'underline' },
})

const contactLinks = [
  { label: profile.email, href: `mailto:${profile.email}` },
  { label: 'bretts.dev', href: profile.siteUrl },
  { label: 'github.com/br-schneider', href: profile.socials.github },
  { label: 'linkedin.com/in/brettcschneider', href: profile.socials.linkedin },
]

export function ResumeDocument() {
  return (
    <Document
      title={`${profile.name} - Resume`}
      author={profile.name}
      language="en-US"
    >
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.title}>{profile.fullTitle}</Text>

        <Text style={styles.heading}>PROFILE</Text>
        <Text>{summary}</Text>

        <Text style={styles.heading}>EXPERIENCE</Text>
        {career.map((role) => (
          <View key={role.company} style={styles.role} wrap={false}>
            <Text style={styles.roleTitle}>
              {role.title}, {role.company}; {role.location} ({role.start} to{' '}
              {role.end})
            </Text>
            {role.highlights.map((highlight) => (
              <View key={highlight} style={styles.highlight}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.highlightText}>{highlight}</Text>
              </View>
            ))}
          </View>
        ))}

        <Text style={[styles.heading, { marginTop: 4 }]}>EDUCATION</Text>
        <Text>
          {education.school}, {education.degree}, {education.year}
        </Text>

        <Text style={styles.contact}>
          {contactLinks.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && ' // '}
              <Link src={link.href} style={styles.link}>
                {link.label}
              </Link>
            </Fragment>
          ))}
        </Text>
      </Page>
    </Document>
  )
}
