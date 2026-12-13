export default {
  name: "topicCategory",
  title: "Topic Category",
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
      title: "Topic Category Title",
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
      name:"image",
      title:"subject image",
      type:"image",
      options:{
        hotspot:true
      }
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