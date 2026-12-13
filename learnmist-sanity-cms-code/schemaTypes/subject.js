export default {
  name: "subject",
  title: "Subject",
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
      title: "Subject Title",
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
      name: "description",
      title: "Description",
      type: "text"
    },
  ],
    preview: {
    select: {
      title: 'titleForList',
      // subtitle: 'title',     
    }
  }
}
