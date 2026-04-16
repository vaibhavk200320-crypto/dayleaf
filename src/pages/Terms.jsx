import React from 'react'
import LegalPageLayout from '../components/LegalPageLayout'
import MarkdownBlock from '../components/MarkdownBlock'
import termsText from '../../Terms of Service.md?raw'

export default function Terms() {
  return (
    <LegalPageLayout title="Terms of Service">
      <MarkdownBlock text={termsText} />
    </LegalPageLayout>
  )
}
