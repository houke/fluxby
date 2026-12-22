import { useLanguage } from '../../contexts/LanguageContext';
import {
  ApiExampleBlock,
  ApiPage,
  Endpoint,
  FieldTable,
  Heading,
  Note,
  SubHeading,
  Text,
} from '../../components/docs/ApiReference';

export default function DocsImport() {
  const { t } = useLanguage();
  const text = t.docs.import;

  return (
    <ApiPage title={text.title} subtitle={text.subtitle} prefix='/api/import'>
      <Heading>{text.csvTitle}</Heading>
      <Text>{text.csvText}</Text>
      <Endpoint method='POST' path='/api/import/csv' />
      <SubHeading>{text.formData}</SubHeading>
      <FieldTable
        fields={[
          {
            name: 'file',
            type: 'File',
            required: true,
            description: text.fileDesc,
          },
          {
            name: 'bank',
            type: 'string',
            required: false,
            description: text.bankDesc,
          },
        ]}
      />
      <ApiExampleBlock name='importCsv' />

      <Heading>{text.otherBanksTitle}</Heading>
      <Text>{text.otherBanksText}</Text>
      <Endpoint method='POST' path='/api/import/generic/parse' />
      <Endpoint method='POST' path='/api/import/generic/import' />

      <Heading>{text.previewTitle}</Heading>
      <Text>{text.previewText}</Text>
      <Endpoint method='POST' path='/api/import/preview' />
      <ApiExampleBlock name='importPreview' />

      <Heading>{text.historyTitle}</Heading>
      <Text>{text.historyText}</Text>
      <Endpoint method='GET' path='/api/import/history' />
      <ApiExampleBlock name='importHistory' />

      <Note icon='💡' title={text.tipTitle}>
        {text.tipText}
      </Note>
    </ApiPage>
  );
}
