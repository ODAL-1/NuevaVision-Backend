import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:4200',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Authorization',
  });

  const config = new DocumentBuilder()
    .setTitle('Nueva Visión API')
    .setDescription('Documentación para la API de Nueva Vision')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  if (process.env.NODE_ENV !== 'production') {
    SwaggerModule.setup('docs', app, document);
  }

  await app.init();

  if (process.env.NODE_ENV !== 'production') {
    const server = app.getHttpServer();
    const router = server._events.request._router;

    const routeMap: Record<string, { method: string; path: string }[]> = {};

    router.stack
      .filter((layer) => layer.route)
      .forEach((layer) => {
        const route = layer.route;
        const path = route.path;
        const methods = Object.keys(route.methods).map((m) => m.toUpperCase());

        const basePath = path.split('/')[1] || '/';
        const group = '/' + basePath;

        if (!routeMap[group]) {
          routeMap[group] = [];
        }

        methods.forEach((method) => {
          routeMap[group].push({ method, path });
        });
      });

    console.log('\n📡 Available Endpoints:\n');

    Object.keys(routeMap).forEach((controllerPath) => {
      console.log(`Controller: ${controllerPath}`);
      routeMap[controllerPath].forEach(({ method, path }) => {
        console.log(`  ${method.padEnd(6)} ${path}`);
      });
      console.log('');
    });
  }

  await app.listen(3000);
}
bootstrap();
