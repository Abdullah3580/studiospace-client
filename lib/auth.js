import {betterAuth} from "better-auth";
import {mongodbAdapter} from "better-auth/adapters/mongodb";
import {MongoClient} from "mongodb";

const globalForMongo = globalThis;
if (!globalForMongo._mongoClient) {
  globalForMongo._mongoClient = new MongoClient(process.env.MONGODB_URI, {
    maxIdleTimeMS: 10000,
    serverSelectionTimeoutMS: 10000,
  });
}
const client = globalForMongo._mongoClient;

export const auth=betterAuth({
  database:mongodbAdapter(client.db("studiospace")),
  emailAndPassword:{enabled:true,autoSignIn:false,minPasswordLength:6},
  socialProviders:{google:{clientId:process.env.GOOGLE_CLIENT_ID,clientSecret:process.env.GOOGLE_CLIENT_SECRET}},
});