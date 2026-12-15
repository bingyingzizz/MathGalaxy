import {createApi} from '../../tools/ai-api/core.mjs';
import {createGetHandler} from '../../tools/ai-api/get.mjs';
import snapshot from '../../tools/ai-api/netlify-snapshot.generated.mjs';
const handler=createGetHandler(createApi(snapshot));
export default handler;
export const config={path:'/v1/*'};
