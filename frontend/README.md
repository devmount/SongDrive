# ![SongDrive Logo Title](../.github/logo.png) :: Frontend

This directory contains all frontend functionality of SongDrive. It's built with the [Amberbase](https://github.com/amberbase/amberbase) client and Tailwind.css.

## Frontend build instructions

1. Get all files from repository

    ```bash
    git clone https://github.com/devmount/SongDrive
    ```

2. Set up and build the backend first, which provides authentication, data storage and the type definitions needed to build the frontend. See the [backend docs](../backend/README.md) for setup instructions.

3. Install all dependencies

    ```bash
    cd SongDrive/frontend
    pnpm install
    ```

4. Now your app is ready to be launched. Create an optimized production build with minification. All build files can be found in the `backend/dist/static` directory.

    ```bash
    pnpm run build
    ```

5. The frontend is served by the backend. While the backend is running, you can access the app under <http://localhost:3000>
