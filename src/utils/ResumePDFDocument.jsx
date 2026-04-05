import { Document, Page, Text, View, StyleSheet, Link } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  contactLine: {
    fontSize: 9,
    color: '#4a4a4a',
    marginBottom: 16,
  },
  sectionContainer: {
    marginTop: 16,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottom: '1pt solid #d8d8d8',
    paddingBottom: 4,
    marginBottom: 8,
  },
  entryTitle: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  entryMeta: {
    fontSize: 9,
    color: '#555555',
    marginBottom: 4,
    marginTop: 2,
  },
  entryDescription: {
    fontSize: 9,
    marginTop: 4,
    lineHeight: 1.5,
  },
  skillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillTag: {
    fontSize: 9,
    backgroundColor: '#f4f4f4',
    padding: '3 6',
    marginRight: 6,
    marginBottom: 6,
  },
  link: {
    fontSize: 9,
    color: '#1a73e8',
  },
  bulletItem: {
    fontSize: 9,
    marginBottom: 3,
  },
  sectionEntry: {
    marginBottom: 8,
  },
  entryLink: {
    fontSize: 9,
    color: '#1a73e8',
    marginTop: 2,
  },
});

function ResumePDFDocument({ resume }) {
  const visible = {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    certifications: true,
    languages: true,
    awards: true,
    customSections: true,
    ...resume.visibleSections,
  };

  const contactItems = [
    resume.personalInfo.email,
    resume.personalInfo.phone,
    resume.personalInfo.location,
    resume.personalInfo.linkedin,
    resume.personalInfo.github,
    resume.personalInfo.website,
  ].filter(Boolean);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{resume.personalInfo.name || 'Full Name'}</Text>
        {contactItems.length > 0 ? (
          <Text style={styles.contactLine}>{contactItems.join(' | ')}</Text>
        ) : null}

        {visible.summary && resume.personalInfo.summary ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Summary</Text>
            <Text style={styles.entryDescription}>{resume.personalInfo.summary}</Text>
          </View>
        ) : null}

        {visible.experience ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Experience</Text>
            {(resume.experience || []).map((item) => (
              <View style={styles.sectionEntry} key={item.id}>
                <Text style={styles.entryTitle}>
                  {item.role || 'Role'} at {item.company || 'Company'}
                </Text>
                <Text style={styles.entryMeta}>
                  {item.location ? `${item.location} · ` : ''}
                  {item.startDate || 'Start'} - {item.current ? 'Present' : item.endDate || 'End'}
                </Text>
                {item.description ? (
                  <Text style={styles.entryDescription}>{item.description}</Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}

        {visible.education ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Education</Text>
            {(resume.education || []).map((item) => (
              <View style={styles.sectionEntry} key={item.id}>
                <Text style={styles.entryTitle}>
                  {item.degree || 'Degree'}{item.field ? ` in ${item.field}` : ''} at {item.institution || 'Institution'}
                </Text>
                <Text style={styles.entryMeta}>
                  {item.startDate || 'Start'} - {item.endDate || 'End'}
                </Text>
                {item.grade ? <Text style={styles.entryMeta}>Grade: {item.grade}</Text> : null}
              </View>
            ))}
          </View>
        ) : null}

        {visible.skills ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Skills</Text>
            <View style={styles.skillRow}>
              {(resume.skills || []).map((item) => (
                <Text style={styles.skillTag} key={item.id}>
                  {item.name}{item.level ? ` (${item.level})` : ''}
                </Text>
              ))}
            </View>
          </View>
        ) : null}

        {visible.languages ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Languages</Text>
            {(resume.languages || []).map((item) => (
              <Text style={styles.bulletItem} key={item.id}>
                • {item.name || 'Language'}{item.proficiency ? ` (${item.proficiency})` : ''}
              </Text>
            ))}
          </View>
        ) : null}

        {visible.awards ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Awards</Text>
            {(resume.awards || []).map((item) => (
              <View style={styles.sectionEntry} key={item.id}>
                <Text style={styles.entryTitle}>{item.title || 'Award Title'}</Text>
                <Text style={styles.entryMeta}>
                  {item.issuer || 'Issuing Organization'}{item.date ? ` · ${item.date}` : ''}
                </Text>
                {item.description ? <Text style={styles.entryDescription}>{item.description}</Text> : null}
              </View>
            ))}
          </View>
        ) : null}

        {visible.customSections ? (
          <View style={styles.sectionContainer}>
            {(resume.customSections || []).filter((section) => section.visible !== false).map((section) => (
              <View style={styles.sectionEntry} key={section.id}>
                <Text style={styles.entryTitle}>{section.title || 'Section'}</Text>
                {(section.entries || []).map((entry) => (
                  <View style={{ marginTop: 4 }} key={entry.id}>
                    <Text style={styles.entryTitle}>{entry.entryTitle || 'Entry Title'}</Text>
                    {entry.description ? <Text style={styles.entryDescription}>{entry.description}</Text> : null}
                    {entry.link ? <Link src={entry.link} style={styles.entryLink}>{entry.link}</Link> : null}
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null}

        {visible.projects ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Projects</Text>
            {(resume.projects || []).map((item) => (
              <View style={styles.sectionEntry} key={item.id}>
                <Text style={styles.entryTitle}>{item.name || 'Project'}</Text>
                {item.techStack ? <Text style={styles.entryMeta}>{item.techStack}</Text> : null}
                {item.description ? <Text style={styles.entryDescription}>{item.description}</Text> : null}
                {item.link ? (
                  <Link style={styles.link} src={item.link}>
                    {item.link}
                  </Link>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}

        {visible.certifications ? (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Certifications</Text>
            {(resume.certifications || []).map((item) => (
              <View style={styles.sectionEntry} key={item.id}>
                <Text style={styles.entryTitle}>{item.name || 'Certification'}</Text>
                <Text style={styles.entryMeta}>
                  {item.issuer || 'Issuer'}{item.date ? ` · ${item.date}` : ''}
                </Text>
                {item.link ? (
                  <Link style={styles.link} src={item.link}>
                    View credential
                  </Link>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}

export default ResumePDFDocument;
