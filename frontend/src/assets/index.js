import landingHero from './backgrounds/landing_hero.jpg';
import signinBackground from './backgrounds/signin_background.jpg';
import camera001 from './cctv_images/camera_001.jpg';
import ruralRoad01 from './highway_images/rural_road_01.jpg';
import trafficJunction01 from './traffic_images/traffic_junction_01.jpg';
import pedestrianCrossing01 from './accident_and_safety/pedestrian_crossing_01.jpg';
import roadInspection01 from './ai_detection/road_inspection_01.jpg';

export const ASSETS = {
  landing_hero: landingHero,
  signin_background: signinBackground,
  cam_001: camera001,
  cam_002: ruralRoad01,
  cam_003: trafficJunction01,
  cam_004: pedestrianCrossing01,
  cam_005: roadInspection01,
};

export function getCameraImage(imageKey) {
  return ASSETS[imageKey] || ASSETS.cam_001;
}
