import { useLanguage } from '../../contexts/LanguageContext';
import {
  ApiExampleBlock,
  ApiPage,
  Endpoint,
  FieldTable,
  Heading,
  SubHeading,
  Text,
} from '../../components/docs/ApiReference';

export default function DocsCategories() {
  const { t } = useLanguage();
  const text = t.docs.categories;

  return (
    <ApiPage
      title={text.title}
      subtitle={text.subtitle}
      prefix='/api/categories'
    >
      <Heading>{text.listTitle}</Heading>
      <Text>{text.listText}</Text>
      <Endpoint method='GET' path='/api/categories' />
      <ApiExampleBlock name='categoriesList' />

      <Heading>{text.createTitle}</Heading>
      <Text>{text.createText}</Text>
      <Endpoint method='POST' path='/api/categories' />
      <SubHeading>{text.requestBody}</SubHeading>
      <FieldTable
        fields={[
          {
            name: 'name',
            type: 'string',
            required: true,
            description: text.nameDesc,
          },
          {
            name: 'parentId',
            type: 'number',
            required: false,
            description: text.parentDesc,
          },
          {
            name: 'color',
            type: 'string',
            required: false,
            description: text.colorDesc,
          },
          {
            name: 'icon',
            type: 'string',
            required: false,
            description: text.iconDesc,
          },
          {
            name: 'description',
            type: 'string',
            required: false,
            description: text.fields.description,
          },
        ]}
      />
      <ApiExampleBlock name='categoriesCreate' />

      <Heading>{text.updateTitle}</Heading>
      <Text>{text.updateText}</Text>
      <Endpoint method='PATCH' path='/api/categories/:id' />

      <Heading>{text.deleteTitle}</Heading>
      <Text>{text.deleteText}</Text>
      <Endpoint method='DELETE' path='/api/categories/:id' />

      <Heading>{text.autoCategorizationTitle}</Heading>
      <Text>{text.autoCategorizationText}</Text>
      <Endpoint method='POST' path='/api/categories/rules' />
      <ApiExampleBlock name='categoriesCreateRule' />
    </ApiPage>
  );
}
