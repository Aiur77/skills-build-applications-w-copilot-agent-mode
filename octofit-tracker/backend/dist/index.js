import app from './app.js';
import { connectDatabase } from './config/database.js';
const PORT = 8000;
async function startServer() {
    await connectDatabase();
    app.listen(PORT, () => {
        console.log(`Octofit backend listening on port ${PORT}`);
    });
}
startServer().catch((error) => {
    console.error('Failed to start backend:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map