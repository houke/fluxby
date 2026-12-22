import { useLanguage } from '../../contexts/LanguageContext';
import {
  ApiExampleBlock,
  ApiPage,
  DocsTable,
  Endpoint,
  FieldTable,
  Heading,
  Note,
  SubHeading,
  Text,
} from '../../components/docs/ApiReference';
import { PATTERN_INTERVALS } from '@fluxby/shared';

export default function DocsSubscriptions() {
  const { t } = useLanguage();
  const text = t.docs.subscriptions;
  const { fields } = text;

  return (
    <ApiPage
      title={text.title}
      subtitle={text.subtitle}
      prefix='/api/recurring'
    >
      <Note icon='🔍' title={text.detectionNote}>
        {text.detectionNoteText}
      </Note>

      <Heading>{text.objectTitle}</Heading>
      <Text>{text.objectText}</Text>
      <FieldTable
        fields={[
          { name: 'id', type: 'string', description: fields.id },
          {
            name: 'merchantName',
            type: 'string | null',
            description: fields.merchantName,
          },
          {
            name: 'patternType',
            type: 'string',
            description: fields.patternType,
          },
          { name: 'avgAmount', type: 'number', description: fields.avgAmount },
          {
            name: 'lastAmount',
            type: 'number',
            description: fields.lastAmount,
          },
          {
            name: 'nextExpectedDate',
            type: 'string | null',
            description: fields.nextExpectedDate,
          },
          {
            name: 'isConfirmed',
            type: 'boolean',
            description: fields.isConfirmed,
          },
          {
            name: 'isVariable',
            type: 'boolean',
            description: fields.isVariable,
          },
          {
            name: 'transactionCount',
            type: 'number',
            description: fields.transactionCount,
          },
        ]}
      />

      <Heading>{text.listTitle}</Heading>
      <Text>{text.listText}</Text>
      <Endpoint method='GET' path='/api/recurring' />
      <SubHeading>{t.docs.common.queryParams}</SubHeading>
      <FieldTable
        fields={[
          {
            name: 'activeOnly',
            type: 'boolean',
            description: text.params.activeOnly,
          },
        ]}
      />
      <ApiExampleBlock name='recurringList' />

      <Heading>{text.statsTitle}</Heading>
      <Text>{text.statsText}</Text>
      <Endpoint method='GET' path='/api/recurring/stats' />
      <ApiExampleBlock name='recurringStats' />

      <Heading>{text.calendarTitle}</Heading>
      <Text>{text.calendarText}</Text>
      <Endpoint method='GET' path='/api/recurring/calendar' />
      <SubHeading>{t.docs.common.queryParams}</SubHeading>
      <FieldTable
        fields={[
          {
            name: 'startDate',
            type: 'string (YYYY-MM-DD)',
            required: true,
            description: text.params.startDate,
          },
          {
            name: 'endDate',
            type: 'string (YYYY-MM-DD)',
            required: true,
            description: text.params.endDate,
          },
        ]}
      />
      <ApiExampleBlock name='recurringCalendar' />

      <Heading>{text.detectTitle}</Heading>
      <Text>{text.detectText}</Text>
      <Endpoint method='POST' path='/api/recurring/detect' />
      <ApiExampleBlock name='recurringDetect' />
      <SubHeading>{text.detectNote}</SubHeading>
      <ul className='text-gray-600 dark:text-gray-400'>
        <li>{text.detectCriteria.minTransactions}</li>
        <li>{text.detectCriteria.minSpan}</li>
        <li>{text.detectCriteria.consistency}</li>
      </ul>

      <Heading>{text.actionsTitle}</Heading>
      <Text>{text.actionsText}</Text>
      <SubHeading>{text.confirmTitle}</SubHeading>
      <Endpoint method='POST' path='/api/recurring/:id/confirm' />
      <ApiExampleBlock name='recurringConfirm' />
      <SubHeading>{text.dismissTitle}</SubHeading>
      <Endpoint method='POST' path='/api/recurring/:id/dismiss' />
      <ApiExampleBlock name='recurringDismiss' />
      <SubHeading>{text.deleteTitle}</SubHeading>
      <Endpoint method='DELETE' path='/api/recurring/:id' />

      <Heading>{text.patternTypesTitle}</Heading>
      <Text>{text.patternTypesText}</Text>
      <DocsTable
        head={[
          t.docs.common.tableType,
          text.intervalColumn,
          text.exampleColumn,
        ]}
      >
        {Object.entries(PATTERN_INTERVALS).map(([type, { min, max }]) => (
          <tr key={type}>
            <td className='px-4 py-3'>
              <code className='text-sm'>{type}</code>
            </td>
            <td className='px-4 py-3 text-sm text-gray-600 dark:text-gray-400'>
              {min}-{max} {text.days}
            </td>
            <td className='px-4 py-3 text-sm text-gray-600 dark:text-gray-400'>
              {text.examples[type]}
            </td>
          </tr>
        ))}
      </DocsTable>
    </ApiPage>
  );
}
