import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import questionBank from './data/loadunlodQuestion.json';
import cleaningQuestions from './data/cleaningQuestions.json';
import packagingQuestions from './data/packagingQuestions.json';
import kitchenApplianceQuestions from './data/kitchenApplianceQuestions.json';
import privateCarDriverQuestions from './data/privateCarDriverQuestions.json';
import warehouseWorkerQuestions from './data/warehouseWorkerQuestions.json';
import vehicleCleanerQuestions from './data/vehicleCleanerQuestions.json';
import portWorkerQuestions from './data/portWorkerQuestions.json';
import scaffoldLaborerQuestions from './data/scaffoldLaborerQuestions.json';
import barberQuestions from './data/barberQuestions.json';
import laundryWorkerQuestions from './data/laundryWorkerQuestions.json';
import gardenCleanerQuestions from './data/gardenCleanerQuestions.json';
import sweetsMakerQuestions from './data/sweetsMakerQuestions.json';
import hospitalCleanerQuestions from './data/hospitalCleanerQuestions.json';
import constructionWorkerQuestions from './data/constructionWorkerQuestions.json';
import contractingWorkerQuestions from './data/contractingWorkerQuestions.json';
import waterTankCleanerQuestions from './data/waterTankCleanerQuestions.json';
import landscapingWorkerQuestions from './data/landscapingWorkerQuestions.json';
import ironnerQuestions from './data/ironerQuestions.json';
import manufacturingOfficerQuestions from './data/manufacturingOfficerQuestions.json';
import welderQuestions from './data/welderQuestions.json';
import blacksmithQuestions from './data/blacksmithQuestions.json';
import baristaQuestions from './data/baristaQuestions.json';
import chefQuestions from './data/chefQuestions.json';
import waiterQuestions from './data/waiterQuestions.json';
import fastFoodQuestions from './data/fastFoodQuestions.json';
import electricianQuestions from './data/electricianQuestions.json';
import butcherQuestions from './data/butcherQuestions.json';
import plumberQuestions from './data/plumberQuestions.json';
import miniTruckDriverQuestions from './data/miniTruckDriverQuestions.json';
import laundryManQuestions from './data/laundryManQuestions.json';
import weldingWorkerQuestions from './data/weldingWorkerQuestions.json';
import cableConnectorQuestions from './data/cableConnectorQuestions.json';
import powerLineQuestions from './data/powerLineQuestions.json';
import workshopWorkerQuestions from './data/workshopWorkerQuestions.json';
import streetCleanerQuestions from './data/streetCleanerQuestions.json';
import motorcycleDriverQuestions from './data/motorcycleDriverQuestions.json';
import craneWorkerQuestions from './data/craneWorkerQuestions.json';
import farmWorkerQuestions from './data/farmWorkerQuestions.json';
import foodBeverageQuestions from './data/foodBeverageQuestions.json';
import CategorySelect from './components/CategorySelect';
import ExamStartModal from './components/ExamStartModal';
import ExamCompleteScreen from './components/ExamCompleteScreen';
import ExamHeader from './components/ExamHeader';
import EndPage from './components/EndPage';
import QuestionCard from './components/QuestionCard';
import QuestionFooter from './components/QuestionFooter';
import QuizFooter from './components/QuizFooter';
import ResultScreen from './components/ResultScreen';

const categories = [
  {
    id: 'loading-unloading',
    title: 'Loading & Unloading Worker',
    headerTitle: 'লোডিং ও আনলোডিং পরীক্ষা',
    description: 'লোডিং, আনলোডিং, PPE এবং warehouse safety সম্পর্কে পরীক্ষা।',
    image: '/images/LOAD-UNLOAD.png',
    imageAlt: 'পণ্য পরিবহনের ট্রাক',
    icon: '',
    questionCount: 15,
    questions: questionBank,
  },
  {
    id: 'office-cleaning',
    title: 'Office Facilities Cleaning Worker',
    headerTitle: 'অফিস ফ্যাসিলিটিজ ক্লিনিং পরীক্ষা',
    description: 'Office cleaning, chemicals, PPE, waste handling এবং hygiene safety।',
    image: '/images/Cleaning.png',
    imageAlt: 'কর্মস্থলের সরঞ্জাম',
    icon: '✦',
    questionCount: 15,
    questions: cleaningQuestions,
  },
  {
    id: 'packaging-worker',
    title: 'Packaging Worker',
    headerTitle: 'প্যাকেজিং ওয়ার্কার পরীক্ষা',
    description: 'Packaging material, labels, box handling এবং machine safety।',
    image: '/images/Packaging.png',
    imageAlt: 'পণ্য সরানোর সরঞ্জাম',
    icon: '□',
    questionCount: 15,
    questions: packagingQuestions,
  },
  {
    id: 'kitchen-appliance-worker',
    title: 'Kitchen Appliance Worker',
    headerTitle: 'কিচেন অ্যাপ্লায়েন্স ওয়ার্কার পরীক্ষা',
    description: 'রান্নাঘরের যন্ত্রপাতি, বৈদ্যুতিক নিরাপত্তা এবং পরিষ্কার-পরিচ্ছন্নতা।',
    image: '/images/Cleaning.png',
    imageAlt: 'রান্নাঘরের সরঞ্জাম',
    icon: 'K',
    questionCount: 15,
    questions: kitchenApplianceQuestions,
  },
  {
    id: 'private-car-driver',
    title: 'Private Car Driver',
    headerTitle: 'প্রাইভেট কার ড্রাইভার পরীক্ষা',
    description: 'সড়ক নিরাপত্তা, গাড়ি পরীক্ষা এবং নিরাপদ চালনার নিয়ম।',
    image: '/images/LOAD-UNLOAD.png',
    imageAlt: 'যানবাহন',
    icon: 'D',
    questionCount: 15,
    questions: privateCarDriverQuestions,
  },
  {
    id: 'warehouse-worker',
    title: 'Warehouse Worker',
    headerTitle: 'ওয়্যারহাউস ওয়ার্কার পরীক্ষা',
    description: 'গুদাম নিরাপত্তা, পণ্য সংরক্ষণ, PPE এবং সরঞ্জাম ব্যবহার।',
    image: '/images/Packaging.png',
    imageAlt: 'গুদামের সরঞ্জাম',
    icon: 'W',
    questionCount: 15,
    questions: warehouseWorkerQuestions,
  },
  {
    id: 'vehicle-cleaner',
    title: 'Vehicle Cleaner',
    headerTitle: 'ভেহিকেল ক্লিনার পরীক্ষা',
    description: 'গাড়ি পরিষ্কার, ক্লিনিং কেমিক্যাল ও কর্মস্থলের নিরাপত্তা।',
    image: '/images/Cleaning.png',
    imageAlt: 'পরিষ্কারের সরঞ্জাম',
    icon: 'V',
    questionCount: 30,
    questions: vehicleCleanerQuestions,
  },
  {
    id: 'port-worker',
    title: 'Port Worker',
    headerTitle: 'পোর্ট ওয়ার্কার পরীক্ষা',
    description: 'বন্দরের কার্গো হ্যান্ডলিং, সংকেত, PPE ও জরুরি নিরাপত্তা।',
    image: '/images/LOAD-UNLOAD.png',
    imageAlt: 'পণ্য পরিবহনের ট্রাক',
    icon: 'P',
    questionCount: 30,
    questions: portWorkerQuestions,
  },
  {
    id: 'scaffold-laborer',
    title: 'Scaffold Laborer',
    headerTitle: 'স্ক্যাফোল্ড শ্রমিক পরীক্ষা',
    description: 'উচ্চতায় কাজ, scaffold inspection ও fall prevention।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'কর্মস্থলের সরঞ্জাম',
    icon: 'S',
    questionCount: 15,
    questions: scaffoldLaborerQuestions,
  },
  {
    id: 'barber',
    title: 'Barber',
    headerTitle: 'বারবার পরীক্ষা',
    description: 'গ্রাহক সেবা, যন্ত্রপাতির পরিচ্ছন্নতা ও ব্যক্তিগত স্বাস্থ্যবিধি।',
    image: 'https://png.pngtree.com/png-clipart/20240527/original/pngtree-barber-logo-art-png-image_15182847.png',
    imageAlt: 'পরিষ্কার-পরিচ্ছন্নতার সরঞ্জাম',
    icon: 'B',
    questionCount: 15,
    questions: barberQuestions,
  },
  {
    id: 'laundry-worker',
    title: 'Laundry Worker',
    headerTitle: 'লন্ড্রি কর্মী পরীক্ষা',
    description: 'লন্ড্রি যন্ত্র, কেমিক্যাল, গরম সরঞ্জাম ও কাপড়ের নিরাপদ ব্যবস্থাপনা।',
    image: '/images/Cleaning.png',
    imageAlt: 'পরিষ্কারের সরঞ্জাম',
    icon: 'L',
    questionCount: 15,
    questions: laundryWorkerQuestions,
  },
  {
    id: 'garden-cleaner',
    title: 'Garden Cleaner',
    headerTitle: 'গার্ডেন ক্লিনার পরীক্ষা',
    description: 'বাগানের সরঞ্জাম, গাছপালা, কেমিক্যাল ও বাইরের কাজের নিরাপত্তা।',
    image: '/images/Cleaning.png',
    imageAlt: 'পরিষ্কারের সরঞ্জাম',
    icon: 'G',
    questionCount: 15,
    questions: gardenCleanerQuestions,
  },
  {
    id: 'sweets-maker',
    title: 'Sweets Maker',
    headerTitle: 'সুইটস মেকার পরীক্ষা',
    description: 'মিষ্টি তৈরির উপকরণ, খাদ্য নিরাপত্তা, তাপমাত্রা ব্যবস্থাপনা ও হাইজিন।',
    image: '/images/Cleaning.png',
    imageAlt: 'সুইটস প্রস্তুতকরণ সরঞ্জাম',
    icon: 'SW',
    questionCount: 15,
    questions: sweetsMakerQuestions,
  },
  {
    id: 'hospital-cleaner',
    title: 'Hospital Cleaner',
    headerTitle: 'হাসপাতাল ক্লিনার পরীক্ষা',
    description: 'হাসপাতাল পরিষ্কার, জীবাণুনাশক ব্যবহার, বর্জ্য segregation এবং infection control।',
    image: '/images/Cleaning.png',
    imageAlt: 'হাসপাতাল পরিষ্কারের সরঞ্জাম',
    icon: 'HC',
    questionCount: 15,
    questions: hospitalCleanerQuestions,
  },
  {
    id: 'construction-worker',
    title: 'Construction Worker',
    headerTitle: 'কনস্ট্রাকশন ওয়ার্কার পরীক্ষা',
    description: 'কাঠামো কাজ, PPE, যন্ত্রপাতি, excavation এবং বিপদ-সচেতনতা।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'কনস্ট্রাকশন কাজের সরঞ্জাম',
    icon: 'CW',
    questionCount: 15,
    questions: constructionWorkerQuestions,
  },
  {
    id: 'contracting-worker',
    title: 'Constracting Worker',
    headerTitle: 'কন্ট্রাক্টিং ওয়ার্কার পরীক্ষা',
    description: 'সাইট নিরাপত্তা, কাজের পরিকল্পনা, টুলস ব্যবহারের নিয়ম এবং কাজের মানদণ্ড।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'সাইট ওয়ার্ক টুলস',
    icon: 'CT',
    questionCount: 15,
    questions: contractingWorkerQuestions,
  },
  {
    id: 'water-tank-cleaner',
    title: 'Water Tank Cleaner',
    headerTitle: 'ওয়াটার ট্যাংক ক্লিনার পরীক্ষা',
    description: 'জলাধার পরিষ্কার, confined space safety, ventilation এবং chemical handling।',
    image: '/images/Cleaning.png',
    imageAlt: 'ট্যাংক পরিষ্কারের সরঞ্জাম',
    icon: 'WT',
    questionCount: 30,
    questions: waterTankCleanerQuestions,
  },
  {
    id: 'landscaping-worker',
    title: 'Landscaping Worker',
    headerTitle: 'ল্যান্ডস্কেপিং ওয়ার্কার পরীক্ষা',
    description: 'বাগান ও লন পরিচর্যা, যন্ত্রপাতি, রাসায়নিক ও বাইরের কাজের নিরাপত্তা।',
    image: '/images/Cleaning.png',
    imageAlt: 'বাগান পরিচর্যার সরঞ্জাম',
    icon: 'LS',
    questionCount: 30,
    questions: landscapingWorkerQuestions,
  },
  {
    id: 'ironer',
    title: 'Ironer',
    headerTitle: 'আইরোনার পরীক্ষা',
    description: 'গরম আয়রন, কাপড়ের নিরাপত্তা, তাপমাত্রা নিয়ন্ত্রণ এবং সঠিক স্ট ironing অনুশীলন।',
    image: '/images/Cleaning.png',
    imageAlt: 'আয়রন ও কাপড়ের নিরাপত্তা',
    icon: 'IR',
    questionCount: 15,
    questions: ironnerQuestions,
  },
  {
    id: 'manufacturing-officer',
    title: 'Manufacturing Officer',
    headerTitle: 'ম্যানুফ্যাকচারিং অফিসার পরীক্ষা',
    description: 'উৎপাদন তদারকি, মেশিন নিরাপত্তা, PPE, বর্জ্য ব্যবস্থাপনা ও কার্যকরী সুরক্ষা নিয়ম।',
    image: '/images/LOAD-UNLOAD.png',
    imageAlt: 'ম্যানুফ্যাকচারিং অফিসার কাজের সরঞ্জাম',
    icon: 'MO',
    questionCount: 15,
    questions: manufacturingOfficerQuestions,
  },
  {
    id: 'welder',
    title: 'Welder',
    headerTitle: 'ওয়েল্ডার পরীক্ষা',
    description: 'ওয়েল্ডিং নিরাপত্তা, আগুন-সুরক্ষা, PPE এবং গরম ধাতু ব্যবস্থাপনা।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'ওয়েল্ডিং সরঞ্জাম',
    icon: 'W',
    questionCount: 15,
    questions: welderQuestions,
  },
  {
    id: 'blacksmith',
    title: 'Blacksmith',
    headerTitle: 'ব্ল্যাকস্মিথ পরীক্ষা',
    description: 'লোহা গরম করা, হাতের সুরক্ষা, কর্মক্ষেত্র নিরাপত্তা ও সরঞ্জাম পরিচালনা।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'ব্ল্যাকস্মিথের কাজের সরঞ্জাম',
    icon: 'BS',
    questionCount: 15,
    questions: blacksmithQuestions,
  },
  {
    id: 'barista',
    title: 'Barista',
    headerTitle: 'বারিস্টা পরীক্ষা',
    description: 'কফি প্রস্তুতি, তাপমাত্রা নিয়ন্ত্রণ, স্বাস্থ্যবিধি ও নিরাপদ পরিষেবা।',
    image: '/images/Cleaning.png',
    imageAlt: 'বারিস্টার সরঞ্জাম',
    icon: 'B',
    questionCount: 15,
    questions: baristaQuestions,
  },
  {
    id: 'chef',
    title: 'Chef',
    headerTitle: 'শেফ পরীক্ষা',
    description: 'খাদ্য নিরাপত্তা, রান্নাঘরের স্বাস্থ্যবিধি, গরম পাত্র ব্যবস্থাপনা ও সুরক্ষা।',
    image: '/images/Cleaning.png',
    imageAlt: 'রান্নাঘরের সরঞ্জাম',
    icon: 'C',
    questionCount: 15,
    questions: chefQuestions,
  },
  {
    id: 'waiter',
    title: 'Waiter',
    headerTitle: 'ওয়েটার পরীক্ষা',
    description: 'খাবার পরিবেশন, পরিষ্কার-পরিচ্ছন্নতা, গ্রাহক সেবা ও নিরাপদ পরিবহন।',
    image: '/images/Cleaning.png',
    imageAlt: 'পরিবেশন সরঞ্জাম',
    icon: 'WT',
    questionCount: 15,
    questions: waiterQuestions,
  },
  {
    id: 'fast-food-maker',
    title: 'Fast Food Maker',
    headerTitle: 'ফাস্ট ফুড মেকার পরীক্ষা',
    description: 'ফাস্ট ফুড প্রস্তুতি, তেল ব্যবস্থাপনা, খাদ্য সুরক্ষা ও নিরাপদ রান্না।',
    image: '/images/Cleaning.png',
    imageAlt: 'ফাস্ট ফুড প্রস্তুতির সরঞ্জাম',
    icon: 'FF',
    questionCount: 15,
    questions: fastFoodQuestions,
  },
  {
    id: 'building-electrician',
    title: 'Building Electrician',
    headerTitle: 'বিল্ডিং ইলেকট্রিশিয়ান পরীক্ষা',
    description: 'ইলেকট্রিক কাজ, শক-সুরক্ষা, বর্তমান ব্যবস্থাপনা ও নিরাপদ ইনস্টলেশন।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'ইলেকট্রিক ওয়ার্কের সরঞ্জাম',
    icon: 'BE',
    questionCount: 15,
    questions: electricianQuestions,
  },
  {
    id: 'butcher',
    title: 'Butcher',
    headerTitle: 'বাটচার পরীক্ষা',
    description: 'মাংস কাটা, স্বাস্থ্যবিধি, ছুরি নিরাপত্তা এবং খাদ্য সুরক্ষা।',
    image: '/images/Cleaning.png',
    imageAlt: 'মাংস কাটা সরঞ্জাম',
    icon: 'BU',
    questionCount: 15,
    questions: butcherQuestions,
  },
  {
    id: 'plumber',
    title: 'Plumber',
    headerTitle: 'প্লাম্বার পরীক্ষা',
    description: 'পাইপ, জল ও গ্যাস সংযোগের নিরাপত্তা, ফিটিং এবং চাপ ব্যবস্থাপনা।',
    image: '/images/Cleaning.png',
    imageAlt: 'পাইপ ও ফিটিং',
    icon: 'PL',
    questionCount: 15,
    questions: plumberQuestions,
  },
  {
    id: 'mini-truck-driver',
    title: 'Mini Truck Driver',
    headerTitle: 'মিনি ট্রাক ড্রাইভার পরীক্ষা',
    description: 'গাড়ি চালনা, লোড নিরাপত্তা, ব্রেক ও রুট সুরক্ষা।',
    image: '/images/LOAD-UNLOAD.png',
    imageAlt: 'মিনি ট্রাক',
    icon: 'MT',
    questionCount: 15,
    questions: miniTruckDriverQuestions,
  },
  {
    id: 'laundry-man',
    title: 'Laundry Man',
    headerTitle: 'লন্ড্রি ম্যান পরীক্ষা',
    description: 'কাপড় ধোয়া, গরম পানি ব্যবহার, মেশিন নিরাপত্তা ও পরিচ্ছন্নতা।',
    image: '/images/Cleaning.png',
    imageAlt: 'লন্ড্রি মেশিন',
    icon: 'LM',
    questionCount: 15,
    questions: laundryManQuestions,
  },
  {
    id: 'welding-worker',
    title: 'Welding Worker',
    headerTitle: 'ওয়েল্ডিং ওয়ার্কার পরীক্ষা',
    description: 'ওয়েল্ডিং নিরাপত্তা, স্পার্ক ও আগুন প্রতিরোধ, PPE ও সরঞ্জাম ব্যবস্থাপনা।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'ওয়েল্ডিং কর্মী',
    icon: 'WW',
    questionCount: 15,
    questions: weldingWorkerQuestions,
  },
  {
    id: 'power-cable-connector',
    title: 'Power Cable Connector',
    headerTitle: 'পাওয়ার ক্যাবল কানেক্টর পরীক্ষা',
    description: 'ক্যাবল সংযোগ, নিরাপদ বিচ্ছিন্নতা, সঠিক রেটিং ও শক রোধ।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'ক্যাবল কানেক্টর',
    icon: 'PC',
    questionCount: 15,
    questions: cableConnectorQuestions,
  },
  {
    id: 'power-line-operator',
    title: 'Power Line Operator',
    headerTitle: 'পাওয়ার লাইন অপারেটর পরীক্ষা',
    description: 'উচ্চ ভোল্টেজ সুরক্ষা, কাজের নীতিমালা ও সিস্টেম নিরাপত্তা।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'পাওয়ার লাইন',
    icon: 'PO',
    questionCount: 15,
    questions: powerLineQuestions,
  },
  {
    id: 'workshop-worker',
    title: 'Workshop Worker',
    headerTitle: 'ওয়ার্কশপ ওয়ার্কার পরীক্ষা',
    description: 'ওয়ার্কশপে নিরাপদ কাজ, সরঞ্জাম ব্যবহারের নিয়ম ও পরিচ্ছন্নতা।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'ওয়ার্কশপ সরঞ্জাম',
    icon: 'WS',
    questionCount: 15,
    questions: workshopWorkerQuestions,
  },
  {
    id: 'street-cleaner-worker',
    title: 'Street Cleaner Worker',
    headerTitle: 'স্ট্রিট ক্লিনার ওয়ার্কার পরীক্ষা',
    description: 'সড়ক পরিষ্কার, নিরাপদ কাজের পথ, বর্জ্য ব্যবস্থাপনা ও স্বাস্থ্যবিধি।',
    image: '/images/Cleaning.png',
    imageAlt: 'সড়ক পরিষ্কারের সরঞ্জাম',
    icon: 'SC',
    questionCount: 15,
    questions: streetCleanerQuestions,
  },
  {
    id: 'motorcycle-driver',
    title: 'Motorcycle Driver',
    headerTitle: 'মোটরসাইকেল ড্রাইভার পরীক্ষা',
    description: 'হেলমেট ও সুরক্ষা সরঞ্জাম, ট্রাফিক নিয়ম, নিরাপদ চালনা ও ডেলিভারি নিরাপত্তা।',
    image: '/images/LOAD-UNLOAD.png',
    imageAlt: 'মোটরসাইকেল',
    icon: 'MD',
    questionCount: 15,
    questions: motorcycleDriverQuestions,
  },
  {
    id: 'crane-worker',
    title: 'Crane Worker',
    headerTitle: 'ক্রেন ওয়ার্কার পরীক্ষা',
    description: 'ক্রেন পরিদর্শন, লোড চার্ট, রিগিং ও স্লিং, হাতের সংকেত এবং উত্তোলন নিরাপত্তা।',
    image: '/images/images__1_-removebg-preview.png',
    imageAlt: 'ক্রেন',
    icon: 'CR',
    questionCount: 30,
    questions: craneWorkerQuestions,
  },
  {
    id: 'farm-worker',
    title: 'Farm Worker',
    headerTitle: 'ফার্ম ওয়ার্কার পরীক্ষা',
    description: 'কীটনাশক ব্যবহার, ট্র্যাক্টর ও কৃষি যন্ত্র, পশু পালন এবং গরমে কাজের নিরাপত্তা।',
    image: '/images/Cleaning.png',
    imageAlt: 'খামারের সরঞ্জাম',
    icon: 'FW',
    questionCount: 30,
    questions: farmWorkerQuestions,
  },
  {
    id: 'food-beverage',
    title: 'Food & Beverage',
    headerTitle: 'ফুড অ্যান্ড বেভারেজ পরীক্ষা',
    description: 'খাদ্য নিরাপত্তা, তাপমাত্রা নিয়ন্ত্রণ, ক্রস-কন্টামিনেশন, ব্যক্তিগত স্বাস্থ্যবিধি ও পানীয় পরিবেশন।',
    image: '/images/Cleaning.png',
    imageAlt: 'খাবার ও পানীয়',
    icon: 'FB',
    questionCount: 15,
    questions: foodBeverageQuestions,
  },
];

function getExamDurationSeconds(questionCount = 15) {
  return (questionCount || 15) * 2 * 60;
}

function shuffleQuestionOptions(question) {
  const options = question.options.map((option, index) => ({
    option,
    isCorrect: index === question.answer,
  }));

  for (let index = options.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
  }

  return {
    ...question,
    options: options.map(({ option }) => option),
    answer: options.findIndex(({ isCorrect }) => isCorrect),
  };
}

function getRandomQuestions(bank, questionCount = 15, shouldShuffleOptions = false) {
  const shuffledQuestions = [...bank];

  for (let index = shuffledQuestions.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledQuestions[index], shuffledQuestions[randomIndex]] = [
      shuffledQuestions[randomIndex],
      shuffledQuestions[index],
    ];
  }

  const randomQuestions = shuffledQuestions.slice(0, questionCount);
  return shouldShuffleOptions ? randomQuestions.map(shuffleQuestionOptions) : randomQuestions;
}

function ExamSetupRoute({ onStart, onBack }) {
  const { categoryId } = useParams();
  const category = categories.find((item) => item.id === categoryId);

  if (!category) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <CategorySelect categories={categories} onSelect={() => {}} />
      <ExamStartModal
        category={category}
        onStart={(name) => onStart(category, name)}
        onBack={onBack}
      />
    </>
  );
}

function ExamRoute({
  selectedCategory,
  questions,
  currentQuestion,
  selectedAnswers,
  answeredCount,
  elapsedSeconds,
  isEndPage,
  onChangeCategory,
  onFinishRequest,
  onFinishConfirm,
  onFinishCancel,
  onQuestionSelect,
  onAnswerSelect,
  onBack,
  onNext,
  isFinished,
}) {
  const { categoryId } = useParams();

  if (!selectedCategory || selectedCategory.id !== categoryId || questions.length === 0) {
    return <Navigate to={selectedCategory ? `/setup/${categoryId}` : '/'} replace />;
  }

  if (isFinished) {
    return <Navigate to={`/result/${categoryId}`} replace />;
  }

  const question = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const categoryQuestionCount = selectedCategory?.questionCount ?? questions.length ?? 15;
  const examDurationSeconds = getExamDurationSeconds(categoryQuestionCount);

  return (
    <main className="h-screen w-full overflow-hidden bg-[#eef6f6] p-0">
      <section className="flex h-full min-h-0 w-full flex-col">
        <div className="shrink-0">
          <ExamHeader
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            answeredCount={answeredCount}
            title={selectedCategory.title}
            remainingSeconds={Math.max(examDurationSeconds - elapsedSeconds, 0)}
            onChangeCategory={onChangeCategory}
            onFinishExam={onFinishRequest}
          />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[110px_minmax(0,1fr)] items-stretch max-[600px]:grid-cols-[56px_minmax(0,1fr)]">
          <QuizFooter
            answeredCount={answeredCount}
            totalQuestions={questions.length}
            currentQuestion={currentQuestion}
            selectedAnswers={selectedAnswers}
            onQuestionSelect={onQuestionSelect}
          />
          <div className="flex min-h-0 min-w-0 flex-col">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 max-[600px]:p-2">
                <QuestionCard
                  question={question}
                  questionNumber={currentQuestion + 1}
                  selectedAnswer={selectedAnswer}
                  onSelect={onAnswerSelect}
                />
              </div>
              <QuestionFooter
                answeredCount={answeredCount}
                totalQuestions={questions.length}
                isAnswerSelected={selectedAnswer !== undefined}
                isFirstQuestion={currentQuestion === 0}
                isLastQuestion={currentQuestion === questions.length - 1}
                onBack={onBack}
                onNext={onNext}
              />
            </div>
          </div>
        </div>
      </section>
      {isEndPage && (
        <EndPage
          onComplete={onFinishConfirm}
          onCancel={onFinishCancel}
          answeredCount={answeredCount}
          totalQuestions={questions.length}
        />
      )}
    </main>
  );
}

function ExamResultRoute({ selectedCategory, isFinished, resultProps }) {
  const { categoryId } = useParams();

  if (!selectedCategory || selectedCategory.id !== categoryId) {
    return <Navigate to="/" replace />;
  }

  if (!isFinished) {
    return <Navigate to={`/exam/${categoryId}`} replace />;
  }

  return (
    <main className="quiz-shell">
      <ResultScreen {...resultProps} />
    </main>
  );
}

function ExamCompleteRoute({ selectedCategory, isFinished, onShowResult, onRestart }) {
  const { categoryId } = useParams();

  if (!selectedCategory || selectedCategory.id !== categoryId) {
    return <Navigate to="/" replace />;
  }

  if (!isFinished) {
    return <Navigate to={`/exam/${categoryId}`} replace />;
  }

  return (
    <ExamCompleteScreen
      onShowResult={() => onShowResult(categoryId)}
      onRestart={onRestart}
    />
  );
}

function App() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [candidateName, setCandidateName] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [examStartedAt, setExamStartedAt] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isEndPage, setIsEndPage] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const answeredCount = selectedAnswers.filter((answer) => answer !== undefined).length;
  const categoryQuestionCount = selectedCategory?.questionCount ?? questions.length ?? 15;
  const examDurationSeconds = getExamDurationSeconds(categoryQuestionCount);
  const score = selectedAnswers.reduce(
    (total, answer, index) => total + (answer === questions[index].answer ? 1 : 0),
    0,
  );

  useEffect(() => {
    if (!selectedCategory || examStartedAt === null || isFinished) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - examStartedAt) / 1000);
      if (elapsed >= examDurationSeconds) {
        setElapsedSeconds(examDurationSeconds);
        setIsEndPage(false);
        setIsFinished(true);
        navigate(`/complete/${selectedCategory.id}`);
        return;
      }
      setElapsedSeconds(elapsed);
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [examDurationSeconds, examStartedAt, isFinished, navigate, selectedCategory]);

  function startExam(category, name = candidateName) {
    setSelectedCategory(category);
    setCandidateName(name);
    setQuestions(getRandomQuestions(category.questions, category.questionCount ?? 15, true));
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(Date.now());
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate(`/exam/${category.id}`);
  }

  function selectAnswer(optionIndex) {
    setSelectedAnswers((answers) => {
      const nextAnswers = [...answers];
      nextAnswers[currentQuestion] = optionIndex;
      return nextAnswers;
    });
  }

  function requestExamFinish() {
    setIsEndPage(true);
  }

  function goToNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((index) => index + 1);
    }
  }

  function restartQuiz() {
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(null);
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate(`/setup/${selectedCategory.id}`);
  }

  function finishExam() {
    setIsEndPage(false);
    setIsFinished(true);
    navigate(`/complete/${selectedCategory.id}`);
  }

  function showResult(categoryId) {
    navigate(`/result/${categoryId}`);
  }

  function changeCategory() {
    setSelectedCategory(null);
    setCandidateName('');
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(null);
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate('/setup/occupation');
  }

  function selectCategory(category) {
    setSelectedCategory(null);
    setCandidateName('');
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(null);
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate(`/setup/${category.id}`);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={<CategorySelect categories={categories} onSelect={selectCategory} />}
      />
      <Route
        path="/setup/occupation"
        element={<CategorySelect categories={categories} onSelect={selectCategory} />}
      />
      <Route
        path="/setup/:categoryId"
        element={<ExamSetupRoute onStart={startExam} onBack={changeCategory} />}
      />
      <Route
        path="/complete/:categoryId"
        element={(
          <ExamCompleteRoute
            selectedCategory={selectedCategory}
            isFinished={isFinished}
            onShowResult={showResult}
            onRestart={restartQuiz}
          />
        )}
      />
      <Route
        path="/exam/:categoryId"
        element={(
          <ExamRoute
            selectedCategory={selectedCategory}
            questions={questions}
            currentQuestion={currentQuestion}
            selectedAnswers={selectedAnswers}
            answeredCount={answeredCount}
            elapsedSeconds={elapsedSeconds}
            isEndPage={isEndPage}
            isFinished={isFinished}
            onChangeCategory={changeCategory}
            onFinishRequest={requestExamFinish}
            onFinishConfirm={finishExam}
            onFinishCancel={() => setIsEndPage(false)}
            onQuestionSelect={setCurrentQuestion}
            onAnswerSelect={selectAnswer}
            onBack={() => setCurrentQuestion((index) => index - 1)}
            onNext={goToNext}
          />
        )}
      />
      <Route
        path="/result/:categoryId"
        element={(
          <ExamResultRoute
            selectedCategory={selectedCategory}
            isFinished={isFinished}
            resultProps={{
              candidateName,
              examTitle: selectedCategory?.headerTitle ?? '',
              questions,
              selectedAnswers,
              score,
              totalQuestions: questions.length,
              answeredCount,
              onRestart: restartQuiz,
            }}
          />
        )}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;