export default {async rewrites(){return [{source:"/server/:path*",destination:`${process.env.SERVER_URL}/:path*`}];}};
