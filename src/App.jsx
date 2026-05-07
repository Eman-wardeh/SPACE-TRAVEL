import { 
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route
} from "react-router-dom";

import Homepage from "./Pages/Homepage.jsx";
import Rootlayout from "./Layout/Rootlayout.jsx";
import Spacecrafts from "./Pages/Spacecrafts.jsx";
import ConstructionPage from "./Pages/ConstructionPage.jsx";
import SpacecraftDetails from "./Pages/SpacecraftDetails.jsx";
import Planets from "./Pages/Planets.jsx";
import ReviewPage from "./Pages/ReviewPage.jsx";
import SeperateSpacecraft from "./Pages/SeperateSpacecraft.jsx";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Rootlayout />}>
      <Route index element={<Homepage />} />

      <Route path="spacecrafts" element={<Spacecrafts />}>
        <Route
          path="constructionPage"
          element={<ConstructionPage/>}
         
        />
        <Route path="reviewpage" element={<ReviewPage />} />
        <Route path="spacecraftdetails" element={<SpacecraftDetails />} >
          <Route path=":id" element={<SeperateSpacecraft />} />
        </Route>
      </Route>
      <Route path="planets" element={<Planets />} />
      <Route path="*" element={<Homepage />} />
    </Route>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
