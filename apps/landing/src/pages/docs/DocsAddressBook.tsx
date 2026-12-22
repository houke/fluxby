import { useLanguage } from '../../contexts/LanguageContext';
import {
  ApiExampleBlock,
  ApiPage,
  Endpoint,
  FieldTable,
  Heading,
  Note,
  Text,
} from '../../components/docs/ApiReference';

export default function DocsAddressBook() {
  const { t } = useLanguage();
  const text = t.docs.addressBook;
  const { fields } = text;

  return (
    <ApiPage
      title={text.title}
      subtitle={text.subtitle}
      prefix='/api/addressbook'
    >
      <Note icon='📒' title={text.overviewTitle}>
        {text.overviewText}
      </Note>

      <Heading>{text.listTitle}</Heading>
      <Text>{text.listText}</Text>
      <Endpoint method='GET' path='/api/addressbook' />
      <ApiExampleBlock name='contactsList' />

      <Heading>{text.objectTitle}</Heading>
      <FieldTable
        fields={[
          { name: 'id', type: 'number', description: fields.id },
          { name: 'iban', type: 'string', description: fields.iban },
          { name: 'ibans', type: 'string[]', description: fields.ibans },
          { name: 'name', type: 'string', description: fields.name },
          {
            name: 'originalName',
            type: 'string | null',
            description: fields.originalName,
          },
          {
            name: 'description',
            type: 'string | null',
            description: fields.description,
          },
          { name: 'notes', type: 'string | null', description: fields.notes },
          {
            name: 'transactionCount',
            type: 'number',
            description: fields.transactionCount,
          },
          {
            name: 'totalIncome',
            type: 'number',
            description: fields.totalIncome,
          },
          {
            name: 'totalExpenses',
            type: 'number',
            description: fields.totalExpenses,
          },
          { name: 'netAmount', type: 'number', description: fields.netAmount },
          {
            name: 'lastTransactionDate',
            type: 'string | null',
            description: fields.lastTransactionDate,
          },
        ]}
      />

      <Heading>{text.createTitle}</Heading>
      <Text>{text.createText}</Text>
      <Endpoint method='POST' path='/api/addressbook' />
      <ApiExampleBlock name='contactsCreate' />

      <Heading>{text.cleanupRulesTitle}</Heading>
      <Text>{text.cleanupRulesText}</Text>
      <Endpoint method='POST' path='/api/addressbook/cleanup-rules' />
      <ApiExampleBlock name='contactsCleanupRule' />

      <Heading>{text.sharedIbansTitle}</Heading>
      <Text>{text.sharedIbansText}</Text>
      <Note icon='💡' title={text.sharedIbansNote}>
        {text.sharedIbansExplanation}
      </Note>
      <Endpoint method='POST' path='/api/addressbook/shared-ibans' />
      <ApiExampleBlock name='contactsSharedIban' />

      <Heading>{text.mergeTitle}</Heading>
      <Text>{text.mergeText}</Text>
      <Endpoint method='POST' path='/api/addressbook/merge' />
      <ApiExampleBlock name='contactsMerge' />

      <Heading>{text.multiIbanTitle}</Heading>
      <Text>{text.multiIbanText}</Text>
      <Endpoint method='POST' path='/api/addressbook/:id/ibans' />
    </ApiPage>
  );
}
