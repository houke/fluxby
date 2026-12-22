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

export default function DocsBudgets() {
  const { t } = useLanguage();
  const text = t.docs.budgets;

  return (
    <ApiPage title={text.title} subtitle={text.subtitle} prefix='/api/budgets'>
      <Heading>{text.listTitle}</Heading>
      <Text>{text.listText}</Text>
      <Endpoint method='GET' path='/api/budgets' />
      <SubHeading>{t.docs.common.queryParams}</SubHeading>
      <FieldTable
        fields={[
          { name: 'month', type: 'string', description: text.monthDesc },
          {
            name: 'startDate, endDate',
            type: 'string',
            description: text.rangeDesc,
          },
        ]}
      />
      <ApiExampleBlock name='budgetsList' />
      <Note icon='📊' title={text.progressNote}>
        {text.progressNoteText}
      </Note>

      <Heading>{text.createTitle}</Heading>
      <Text>{text.createText}</Text>
      <Endpoint method='POST' path='/api/budgets' />
      <SubHeading>{text.requestBody}</SubHeading>
      <FieldTable
        fields={[
          {
            name: 'amount',
            type: 'number',
            required: true,
            description: text.amountDesc,
          },
          {
            name: 'categoryId',
            type: 'number',
            required: false,
            description: text.categoryIdDesc,
          },
          {
            name: 'period',
            type: 'string',
            required: false,
            description: text.periodDesc,
          },
        ]}
      />
      <ApiExampleBlock name='budgetsCreate' />

      <Heading>{text.updateTitle}</Heading>
      <Text>{text.updateText}</Text>
      <Endpoint method='PATCH' path='/api/budgets/:id' />

      <Heading>{text.deleteTitle}</Heading>
      <Text>{text.deleteText}</Text>
      <Endpoint method='DELETE' path='/api/budgets/:id' />
    </ApiPage>
  );
}
