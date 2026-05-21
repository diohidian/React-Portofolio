import { useEffect, useState } from "react";
import FeatureItem from "./FeatureItem";
import featuresData from "@/utils/data/feature.json";
import Link from "next/link";
const Feature = () => {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    setFeatures(featuresData);
  }, []);

  return (
    <div className="row">
      {features.map((data, index) => {
        return (
          <div className="col-md-3" key={index}>
            <FeatureItem name={data.name} cover={data.cover} summary={data.summary} Link={data.Link}></FeatureItem>
          </div>
        );
      })}
    </div>
  );
};

export default Feature;
