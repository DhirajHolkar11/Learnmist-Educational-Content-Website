export default {
  name: "technologyFact",
  title: "Technology Fact",
  type: "document",

  fields: [

    {
      name: "title",
      type: "string"
    },

    {
      name: "slug",
      type: "slug",
      options: {
        source: "title"
      }
    },

    {
      name: "excerpt",
      title: "Short Description",
      type: "text"
    },

    {
      name: "featuredImage",
      type: "image",
      options: {
        hotspot: true
      }
    },

    {
      name: "publishedAt",
      type: "datetime"
    },

    {
      name: "content",
      type: "array",
      of: [
        {type:"block"},
        {type:"image"},
        {type:"code"},
        {type:"table"}
      ]
    }

  ]
}