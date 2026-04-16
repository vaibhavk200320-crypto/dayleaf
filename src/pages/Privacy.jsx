import React from 'react'
import LegalPageLayout from '../components/LegalPageLayout'
import MarkdownBlock from '../components/MarkdownBlock'
import privacyText from '../../Privacy Policy.md?raw'

export default function Privacy() {
  return (
    <LegalPageLayout title="Privacy Policy">
      <MarkdownBlock text={privacyText} />
    </LegalPageLayout>
  )
}
