# MapApiDemo (BinaryDemo)

React Native app (0.81) that lists products from [DummyJSON](https://dummyjson.com/), manages a cart with Redux + persistence, checks out with a shipping form, and stores order history.

## Prerequisites

- **Node.js** 18 or newer ([engines](package.json))
- **npm** (comes with Node)
- **React Native environment** for your target platform:
  - **Android:** Android Studio, SDK, emulator or USB device with debugging
  - **iOS (macOS only):** Xcode, CocoaPods, simulator or device

## Project setup

1. **Open a terminal in the project root** (the folder that contains `package.json`).

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Assets:** The app expects images under `src/assets/`:

   - `BackButton.png`
   - `cart.png`
   - `UserIcon.png`
   - `Filter.jpg`

   If these files are missing, Metro may fail to bundle or screens will show broken images. Add the files or update the `require(...)` paths in `Header.tsx` and `HomeScreen.tsx`.

4. **iOS pods (macOS, first time or after native changes):**

   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

## Run the app

1. **Start Metro (JavaScript bundler)** — keep this terminal open:

   ```bash
   npm start
   ```

2. **In a second terminal**, run the native app:

   - **Android** (emulator running or device connected):

     ```bash
     npm run android
     ```

   - **iOS** (macOS):

     ```bash
     npm run ios
     ```

## Other scripts

| Command        | Description        |
| -------------- | ------------------ |
| `npm run lint` | Run ESLint         |
| `npm test`     | Run Jest tests     |

## API configuration

Base URL is in `src/config/url.config.js` (default: `https://dummyjson.com/`). Product listing uses the `products` endpoint with pagination (`limit` / `skip`).

## App screens (navigation)

Stack navigator (`src/navigation/index.tsx`), initial route **HomeScreen**:

| Screen            | Route name        | Role |
| ----------------- | ----------------- | ---- |
| **Home**          | `HomeScreen`      | Browse/search products, infinite scroll, sort by price (modal), quantity +/-, add to cart; header cart and user icons. |
| **Cart**          | `CartScreen`      | Line items from Redux, adjust quantity, remove, total price, **Checkout** button. |
| **Checkout**      | `CheckoutScreen`  | Order recap, shipping form (Formik + Yup), **Continue** places order in Redux and shows success modal → Order Summary. |
| **Order Summary** | `OrderSummery`    | Lists past orders grouped by date (from persisted Redux), with items and ship-to address. |

Supporting pieces under `src/`: Redux store (`store/`, `slice/dealSlice.tsx`), axios helpers (`config/axios`), shared UI (`component/`), utilities (`utils/`), flash messages (`messageHelper/Helper.tsx`).
