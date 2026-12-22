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

export default function DocsAnalytics() {
  const { t } = useLanguage();
  const text = t.docs.analytics;
  const { startDateDesc, endDateDesc } = t.docs.transactions;

  return (
    <ApiPage
      title={text.title}
      subtitle={text.subtitle}
      prefix='/api/analytics'
    >
      <SubHeading>{text.queryParams}</SubHeading>
      <Text>{text.queryText}</Text>
      <FieldTable
        fields={[
          { name: 'startDate', type: 'string', description: startDateDesc },
          { name: 'endDate', type: 'string', description: endDateDesc },
        ]}
      />

      <Heading>{text.dashboardTitle}</Heading>
      <Text>{text.dashboardText}</Text>
      <Endpoint method='GET' path='/api/analytics/dashboard' />
      <ApiExampleBlock name='analyticsDashboard' />

      <Heading>{text.monthlyTitle}</Heading>
      <Text>{text.monthlyText}</Text>
      <Endpoint method='GET' path='/api/analytics/monthly' />
      <ApiExampleBlock name='analyticsMonthly' />

      <Heading>{text.categoriesTitle}</Heading>
      <Text>{text.categoriesText}</Text>
      <Endpoint method='GET' path='/api/analytics/categories' />
      <ApiExampleBlock name='analyticsCategories' />

      <Note icon='💡' title={text.tipTitle}>
        {text.tipText}
      </Note>
    </ApiPage>
  );
}
