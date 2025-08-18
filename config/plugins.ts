module.exports = ({ env }) => ({
  upload: {
    config: {
      provider: 'cloudinary',
      providerOptions: {
        cloud_name: env('CLOUDINARY_NAME'),
        api_key: env('CLOUDINARY_KEY'),
        api_secret: env('CLOUDINARY_SECRET'),
      },
      actionOptions: {
        upload: {
          folder: 'strapi-uploads',
          resource_type: 'auto',
          eager: [
            { 
              width: 300, 
              height: 300, 
              crop: 'fill',
              format: 'jpg',
              quality: 'auto'
            },
            { 
              width: 150, 
              height: 150, 
              crop: 'thumb',
              format: 'jpg',
              quality: 'auto'
            }
          ],
          fetch_format: 'auto',
        },
        uploadStream: {},
        delete: {},
      },
      sizeLimit: 250 * 1024 * 1024,
    },
  },
});