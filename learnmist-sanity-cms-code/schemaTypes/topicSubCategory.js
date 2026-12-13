export default {
  name: "topicSubCategory",
  title: "Topic Sub Category",
  type: "document",
  fields: [
    {
      name: "titleForList",
      title: "title for list",
      type: "string",
      validation: Rule => Rule.required()
    },
    {
      name: "title",
      title: "Topic Sub Category Title",
      type: "string",
      validation: Rule => Rule.required()
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title"
      },
      validation: Rule => Rule.required()
    },
    {
      name: "subject",
      title: "Subject",
      type: "reference",
      to: [{ type: "subject" }],
      weak:true,
      validation: Rule => Rule.required()
    },
    {
      name: "topicCategoryLink",
      title: "topic category link",
      type: "reference",
      to: [{ type: "topicCategory" }],
      weak:true,
      validation: Rule => Rule.required()
    },
    {
      name: "order",
      title: "Order",
      type: "number"
    }
  ],
  preview: {
    select: {
      title: 'titleForList',
      // subtitle: 'title',     
    }
  }
};