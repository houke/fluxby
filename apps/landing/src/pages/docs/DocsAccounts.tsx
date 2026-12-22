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

export default function DocsAccounts() {
  const { t } = useLanguage();
  const text = t.docs.accounts;

  return (
    <ApiPage title={text.title} subtitle={text.subtitle} prefix='/api/accounts'>
      <Heading>{text.listTitle}</Heading>
      <Text>{text.listText}</Text>
      <Endpoint method='GET' path='/api/accounts' />
      <ApiExampleBlock name='accountsList' />

      <Heading>{text.createTitle}</Heading>
      <Text>{text.createText}</Text>
      <Endpoint method='POST' path='/api/accounts' />
      <SubHeading>{text.requestBody}</SubHeading>
      <FieldTable
        fields={[
          {
            name: 'iban',
            type: 'string',
            required: true,
            description: text.ibanDesc,
          },
          {
            name: 'name',
            type: 'string',
            required: true,
            description: text.nameDesc,
          },
          {
            name: 'type',
            type: 'string',
            required: false,
            description: text.typeDesc,
          },
        ]}
      />
      <ApiExampleBlock name='accountsCreate' />

      <Heading>{text.deleteTitle}</Heading>
      <Text>{text.deleteText}</Text>
      <Endpoint method='DELETE' path='/api/accounts/:id' />

      <Heading>{text.deleteAllTitle}</Heading>
      <Text>{text.deleteAllText}</Text>
      <Endpoint method='DELETE' path='/api/accounts' />
      <Note icon='💡' title={text.noteTitle}>
        {text.noteText}
      </Note>
    </ApiPage>
  );
}
