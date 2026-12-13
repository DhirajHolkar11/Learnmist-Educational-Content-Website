export default {
  name: "topic",
  title: "Topic",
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
      title: "Topic Title",
      type: "string",
      validation: Rule => Rule.required()
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96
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
      name: "category",
      title: "Topic Category",
      type: "reference",
      to: [{ type: "topicCategory" }],
      weak:true,
      validation: Rule => Rule.required()
    },

    {
      name:"subCategory",
      title:"Topic Sub Category",
      type:"reference",
      to:[{type:"topicSubCategory"}],
      weak:true,
    },

    {
      name: "order",
      title: "Topic Order",
      type: "number",
      description: "Controls lesson order in sidebar"
    },



  ],
  preview: {
    select: {
      title: 'titleForList',
      // subtitle: 'title',     
    }
  }
}
