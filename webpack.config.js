import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";
import webpack from "webpack";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const env = resolve(__dirname, ".env");
if (existsSync(env)) process.loadEnvFile(env);

const config = {
    entry: {
        firebase: "./src/scripts/unbundle/firebase.js",
        dropzone: "./src/scripts/unbundle/dropzone.js",
        emailjs: "./src/scripts/unbundle/emailjs.js"
    },
    output: {
        path: resolve(__dirname, "./src/scripts"),
        filename: "[name].bundle.js",
    },
    devtool: "eval-source-map",
    plugins: [
        new webpack.EnvironmentPlugin(["REMOVEBG_API_KEY"]),
    ],
};

export default config;
