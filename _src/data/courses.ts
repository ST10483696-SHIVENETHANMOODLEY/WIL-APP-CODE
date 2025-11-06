import { Course } from '../types';

export const courses: { [key: string]: Course } = {
  'First Aid': {
    id: 'fa',
    name: 'First Aid',
    duration: '6-month',
    fee: 1500,
    purpose: 'To provide first aid awareness and basic life support',
    content: [
      'Wounds and bleeding',
      'Burns and fractures',
      'Emergency scene management',
      'Cardio-Pulmonary Resuscitation (CPR)',
      'Respiratory distress e.g., Choking, blocked airway'
    ]
  },
  'Sewing': {
    id: 'se',
    name: 'Sewing',
    duration: '6-month',
    fee: 1500,
    purpose: 'To provide alterations and new garment tailoring services',
    content: [
      'Types of stitches',
      'Threading a sewing machine',
      'Sewing buttons, zips, hems and seams',
      'Alterations',
      'Designing and sewing new garments'
    ]
  },
  'Landscaping': {
    id: 'la',
    name: 'Landscaping',
    duration: '6-month',
    fee: 1500,
    purpose: 'To provide landscaping services for new and established gardens',
    content: [
      'Indigenous and exotic plants and trees',
      'Fixed structures (fountains, statues, benches, tables, built-in braai)',
      'Balancing of plants and trees in a garden',
      'Aesthetics of plant shapes and colours',
      'Garden layout'
    ]
  },
  'Life Skills': {
    id: 'ls',
    name: 'Life Skills',
    duration: '6-month',
    fee: 1500,
    purpose: 'To provide skills to navigate basic life necessities',
    content: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading and writing literacy',
      'Basic numeric literacy'
    ]
  },
  'Child Minding': {
    id: 'cm',
    name: 'Child Minding',
    duration: '6-week',
    fee: 750,
    purpose: 'To provide basic child and baby care',
    content: [
      'Birth to six-month old baby needs',
      'Seven-month to one year old needs',
      'Toddler needs',
      'Educational toys'
    ]
  },
  'Cooking': {
    id: 'co',
    name: 'Cooking',
    duration: '6-week',
    fee: 750,
    purpose: 'To prepare and cook nutritious family meals',
    content: [
      'Nutritional requirements for a healthy body',
      'Types of protein, carbohydrates and vegetables',
      'Planning meals',
      'Tasty and nutritious recipes',
      'Preparation and cooking of meals'
    ]
  },
  'Garden Maintenance': {
    id: 'gm',
    name: 'Garden Maintenance',
    duration: '6-week',
    fee: 750,
    purpose: 'To provide basic knowledge of watering, pruning and planting in a domestic garden',
    content: [
      'Pruning and propagation of plants',
      'Planting techniques for different plant types'
    ]
  },
};

export const sixMonthCourses = Object.keys(courses).filter(key => courses[key].duration === '6-month');
export const sixWeekCourses = Object.keys(courses).filter(key => courses[key].duration === '6-week');