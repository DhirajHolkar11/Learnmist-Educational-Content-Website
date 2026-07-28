export default {
  name: "lesson",
  title: "Lesson",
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
      title: "Lesson Title",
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
      name: "order",
      title: "Lesson Order",
      type: "number",
      description: "Controls lesson order in sidebar"
    },
    {
      name: "topic",
      title: "Topic",
      type: "reference",
      to: [{ type: "topic" }],
      weak:true,
      validation: Rule => Rule.required()
    },
    {
      name: "parentLesson",
      title: "Parent Lesson (Dropdown Group)",
      type: "reference",
      to: [{ type: "lesson" }],
      description: "Select a lesson to group this under in the sidebar"
    },

    {
      name: "content",
      title: "Lesson Content",
      type: "array",
      of: [
      { type: "block" },


      {
  type: "image",
  options: {
    hotspot: true
  },
  fields: [
    {
      name: "alt",
      title: "Alt Text",
      type: "string"
    },
    {
      name: "caption",
      title: "Caption",
      type:"string"
    },
    {
      name: "source",
      title: "Source",
      type: "string"
    }
  ]
},

      { type: "code" },
      {type: "table"}
      ]
    }

  ],

  preview: {
    select: {
      title: 'titleForList',
      // subtitle: 'title',     
    }
  }

}




