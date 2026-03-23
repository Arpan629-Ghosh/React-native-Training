1. React Native: An open source framework for developing mobile application. It is cross platformed means - write once and run on both android and ios.

2. There is basically to approach to develop mobile application in React Native ---> i. with Framework (Expo).
                                                                                     ii. Without Framework (React native cli)
    In production always choose react-native-cli because with this we can solve problem with our own thoughts and own component. Everything is created from scratch. If you have constraints that not solved by framework then go for cli.


3.                                          --------------Environment Setup--------------- 

    # ios :

        Here we need node, watchman, React-native command line interface, cocapode and xcode

        # Node & Watchman
        --> Recomend install Node & Watchman using <HomeBrew>
        Install HomeBrew : </bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)">
        HomweBrew is a open source package that manage the macOs to automatically install, update, manage the software, utilities and developer apps

        Key Things Homebrew Does:
        Installs Software Simply: It allows you to install, update, and uninstall software with simple commands like brew install <package>.

        Manages Dependencies: When installing a tool, Homebrew automatically installs all necessary supporting libraries (dependencies), saving time.

        Installs Casks (GUI Apps): Through "Cask," it can install macOS GUI applications such as Google Chrome, Visual Studio Code, or Zoom.

        Updates Everything: The brew update and brew upgrade commands keep all installed software up-to-date in one step.

        Keeps Files Organized: It installs software in its own directory and symlinks files into the system, keeping your system organized and easy to clean up. 
        It is highly recommended for developers and power users to install tools like Git, Python, Node.js, and wget. 

    After installing HomeBrew Install The following: <brew install node> and <brew install watchman>

    # Watchman: Watchman is a tool by Facebook that watch the changes in file system

        # Xcode: 
        --> install the latest version of Xcode from "Mac App Sore". Installing Xcode will also install ios simulator and related tools that will be required for build ios app.

        Xcode is Apple's official, free Integrated Development Environment (IDE) used to create, test, and distribute applications for all Apple platforms, including iOS, macOS, watchOS, tvOS, and visionOS. It is an all-in-one workspace that integrates various tools necessary for the entire app development lifecycle.

        Command Line Tools
            You will also need to install the Xcode Command Line Tools. Open Xcode, then choose Settings... (or Preferences...) from the Xcode menu. Go to the Locations panel and install the tools by selecting the most recent version in the Command Line Tools dropdown.

        Installing an iOS Simulator in Xcode
            To install a simulator, open Xcode > Settings... (or Preferences...) and select the Platforms (or Components) tab. Select a simulator with the corresponding version of iOS you wish to use.

            If you are using Xcode version 14.0 or greater to install a simulator, open Xcode > Settings > Platforms tab, then click "+" icon and select iOS… option.

        # Cocapods:
        --> Cocapods is a dependency manager for MacOs. Cocapods is a RubyGem.
        Install CocoaPods by running the following command: $ gem install cocoapods . If face any issue go to official docs.

        RubyGems is a package manager for the Ruby programming language that provides a standard format for distributing Ruby programs and libraries (in a self-contained format called a "gem"), a tool designed to easily manage the installation of gems, and a server for distributing them.

    # android : 
        For android you will need Node, Watchman, JDK and And Android studio

        # Node and Watchman (with Homebrew) --> same as ios

        # Java Development Kit: 

        Recommend installing the OpenJDK distribution called Azul Zulu using Homebrew. Run the following commands in a Terminal after installing Homebrew: 


        brew install --cask zulu@17

        # Get path to where cask was installed to find the JDK installer
        brew info --cask zulu@17

        # ==> zulu@17: <version number>
        # https://www.azul.com/downloads/
        # Installed
        # /opt/homebrew/Caskroom/zulu@17/<version number> (185.8MB) (note that the path is /usr/local/Caskroom on non-Apple Silicon Macs)
        # Installed using the formulae.brew.sh API on 2024-06-06 at 10:00:00

        # Navigate to the folder
        open /opt/homebrew/Caskroom/zulu@17/<version number> # or /usr/local/Caskroom/zulu@17/<version number>

        After opening Finder, double click the Double-Click to Install Azul Zulu JDK 17.pkg package to install the JDK.

        After the JDK installation, add or update your JAVA_HOME environment variable in ~/.zshrc (or in ~/.bash_profile).

        If you used above steps, JDK will likely be located at /Library/Java/JavaVirtualMachines/zulu-17.jdk/Contents/Home:

        The Zulu OpenJDK distribution offers JDKs for both Intel and M1 Macs. This will make sure your builds are faster on M1 Macs compared to using an Intel-based JDK.

        # Install Android Development Environment :

        Setting up your development environment can be somewhat tedious if you're new to Android development. If you're already familiar with Android development, there are a few things you may need to configure. In either case, please make sure to carefully follow the next few steps.

        1. Install Android Studio
        Download and install Android Studio. While on Android Studio installation wizard, make sure the boxes next to all of the following items are checked:

        Android SDK
        Android SDK Platform
        Android Virtual Device
        Then, click "Next" to install all of these components.

        note
        If the checkboxes are grayed out, you will have a chance to install these components later on.

        Once setup has finalized and you're presented with the Welcome screen, proceed to the next step.

        2. Install the Android SDK
        Android Studio installs the latest Android SDK by default. Building a React Native app with native code, however, requires the Android 15 (VanillaIceCream) SDK in particular. Additional Android SDKs can be installed through the SDK Manager in Android Studio.

        To do that, open Android Studio, click on "More Actions" button and select "SDK Manager".

        Android Studio Welcome

        tip
        The SDK Manager can also be found within the Android Studio "Settings" dialog, under Languages & Frameworks → Android SDK.

        Select the "SDK Platforms" tab from within the SDK Manager, then check the box next to "Show Package Details" in the bottom right corner. Look for and expand the Android 15 (VanillaIceCream) entry, then make sure the following items are checked:

        Android SDK Platform 35
        Intel x86 Atom_64 System Image or Google APIs Intel x86 Atom System Image or (for Apple M1 Silicon) Google APIs ARM 64 v8a System Image
        Next, select the "SDK Tools" tab and check the box next to "Show Package Details" here as well. Look for and expand the "Android SDK Build-Tools" entry, then make sure that 36.0.0 and Android SDK Command-line Tools (latest) are selected.

        Finally, click "Apply" to download and install the Android SDK and related build tools.

        3. Configure the ANDROID_HOME environment variable
        The React Native tools require some environment variables to be set up in order to build apps with native code.

        Add the following lines to your ~/.zprofile or ~/.zshrc (if you are using bash, then ~/.bash_profile or ~/.bashrc) config file:

        shell
        export ANDROID_HOME=$HOME/Library/Android/sdk
        export PATH=$PATH:$ANDROID_HOME/emulator
        export PATH=$PATH:$ANDROID_HOME/platform-tools

        Run source ~/.zprofile (or source ~/.bash_profile for bash) to load the config into your current shell. Verify that ANDROID_HOME has been set by running echo $ANDROID_HOME and the appropriate directories have been added to your path by running echo $PATH.

        note
        Please make sure you use the correct Android SDK path. You can find the actual location of the SDK in the Android Studio "Settings" dialog, under Languages & Frameworks → Android SDK.

        Preparing the Android device
        You will need an Android device to run your React Native Android app. This can be either a physical Android device, or more commonly, you can use an Android Virtual Device which allows you to emulate an Android device on your computer.

        Either way, you will need to prepare the device to run Android apps for development.

        Using a physical device
        If you have a physical Android device, you can use it for development in place of an AVD by plugging it in to your computer using a USB cable and following the instructions here.

        Using a virtual device
        If you use Android Studio to open ./AwesomeProject/android, you can see the list of available Android Virtual Devices (AVDs) by opening the "AVD Manager" from within Android Studio. Look for an icon that looks like this:

        Android Studio AVD Manager
        If you have recently installed Android Studio, you will likely need to create a new AVD. Select "Create Virtual Device...", then pick any Phone from the list and click "Next", then select the VanillaIceCream API Level 35 image.

        Click "Next" then "Finish" to create your AVD. At this point you should be able to click on the green triangle button next to your AVD to launch it.


4.                                  ------------Creating a new application--------------

    //Delete existing application because it will cause issue later on. -->  "npm uninstall -g react-native-cli @react-native-community/cli"
    //Create Fresh Application -->  "<npx @react-native-community/cli@latest init Project_Name>" 
    //Create Application with specific react version --> "<npx @react-native-community/cli@X.XX.X init AwesomeProject --version X.XX.X>"

     Metro : Metro is the Javascript build tool for React-Native. It takes in an entry file and options and gives a single javascript file that include all codes and dependencies.
    Metro has three separate stages in its bundling process:

            i. Resolution
            ii. Transformation
            iii. Serialization
    //Resolution: Metro needs to build a graph of all the modules that are required from the entry point. To find which file is required from another file Metro uses a resolver. In reality this stage happens in parallel with the transformation stage.

    // Transformation : All modules go through a transformer. A transformer is responsible for converting (transpiling) a module to a format that is understandable by the target platform (eg. React Native). Transformation of modules happens in parallel based on the amount of cores that you have.

    // Serialization : As soon as all the modules have been transformed they will be serialized. A serializer combines the modules to generate one or multiple bundles. A bundle is literally a bundle of modules combined into a single JavaScript file.

                To start the Metro development server, run the following from your project folder: "<npm start>"
    In short Metro is similar as vite, but it builds end-to-end for React-native. For instance Metro uses <babel> to transform syntax such as jsx to javascript.

   # What babel can do ?
   --> babel basically convert ECMASCRIPT15+ into a backward compatible version.
        1. Syntax Transformation
        2. Polyfill feature that are missinig in target environment.   
    <Babel Input: ES2015 arrow function
    [1, 2, 3].map(n => n + 1);
    Babel Output: ES5 equivalent
    [1, 2, 3].map(function(n) {
    return n + 1;
    });>

   # Run the application with -- "npm run android"

5. Understanding the folder structure:

    @ Root Directory : The root directory of a React Native Project contain the important files and folders that are resposible to managing Project dependencies, configuration and entry point.

    @ Key files and Folders : 
    * node-modules: Contains all the dependencies and the sub dependencies installed via npm or yarn. Typically we don't touch this folder directly.
    * package.json : List our project dependencies, scripts and other metadata. It's crucial for managing dependencies and scripts. 
    * package-lock.json : Locks all the version of dependencies installed. Ensuring consistecny across different environment.
    * index.js: The entry point of our react native app. Usually Registering main component of the app.
    
    @ Core Folders: 
    * android/ : Contain all the native android code and configuration files, necessary if anyone need to write or modify native android code.
    * ios/ : Contain all the native ios code and configuration files, necessary if anyone need to write or modify native ios code.
    * app/ or src/: Often the main folder for your JavaScript/TypeScript code, such as components, screens, and services. This is where most of your app's code resides.

    @ Common Subfolders:
    * components/: Reusable UI components, helping to organize and reuse UI elements across different parts of the app.
    * screens/: Components representing different screens or views, making it easier to manage navigation and individual screens.
    * navigations/: Navigation configuration and components, used to define the app’s navigation structure.
    * assets/: Images, fonts, and other static assets, keeping all static resources organized.
    * redux/ (if using Redux for state management): Actions, reducers, and store configuration for managing the global state of the application.
    * styles/: Common styles used across components and screens, helping maintain a consistent design and simplifying style management.

    @ Configuration and utility files: 
    * babel.config.js: It configure the babel . Tell how babel transpile the code.
    [Breif Explanation : What this file does (in React Native):
    .babelrc or babel.config.js tells Babel how to convert your modern JavaScript (and JSX) into code that React Native can understand and run.

    presets: ['module:@react-native/babel-preset'] → uses React Native’s default setup to handle things like JSX, new JS features, etc.

    In simple terms:
    👉 It “translates” your code into a compatible version for the app.

    What happens if you remove it?

    Your app will likely fail to build or run ❌
    JSX and modern JavaScript may not be understood
    You may get errors like “unexpected token” or syntax errors]

    * .eslintrc.js: Eslint configuration file . Setting up linting rules for our project
    [Breif Explanation: What this file does (in React Native):
    .eslintrc.js is a config file for ESLint, a tool that checks your code for mistakes and enforces coding style.

    root: true → tells ESLint this is the main config file (don’t look outside this folder).
    extends: '@react-native' → uses predefined rules made for React Native apps (best practices, common error checks, etc.).

    In simple terms:
    👉 It helps keep your code clean, consistent, and error-free while you write it.

    What happens if you remove it?

    ESLint may stop working or use default/basic rules
    You won’t get helpful warnings/errors for bad code
    Code quality and consistency may decrease
    Your app will still run normally (no direct effect on execution)]

    * .prettierrc.js: Prettier configuration file. Configure code formatting rule.

    * metro.config.js: Configuration file for metro bundler . A JavaScript bundler used by React Native.

    * .gitignore: Specify file and folder to be ignore by git repository.

    @ The android/ Folder
    The android/ folder contains all the native Android code and configuration files necessary to build and run your React Native app on an Android device or emulator.

    // Key Files and Folders
    * build.gradle: The top-level build file where you can add configuration options common to all sub-projects/modules.
    * Gradle is an open-source build automation tool that automates the process of creating software applications from source code. It is   widely used for Java, Kotlin, Android, and C++ projects, handling repetitive tasks like compiling code, managing dependencies, running tests, and packaging applications.
    * gradle.properties: Configuration properties for the Gradle build system.
    * gradlew and gradlew.bat: Scripts to run Gradle commands on Unix-based and Windows systems, respectively.
    * settings.gradle: Specifies the project’s modules, including any external libraries or additional modules your project might depend on.


    Subfolders

    ** app/
    * build.gradle: The build file for the app module, containing configurations and dependencies specific to your app.
    * src/: Contains the source code for the Android part of your app.

    ** main/:
    * AndroidManifest.xml: Describes essential information about your app to the Android build tools, the Android operating system, and Google Play.

    ** java/: Contains Java or Kotlin source files, including MainActivity.java or MainActivity.kt, the entry point of the app.
    ** res/: Contains app resources such as layouts, drawable files (images), strings, and other XML files used by the app.
    ** assets/: Stores raw asset files needed by your app, such as fonts or other binary files.
    ** jniLibs/: Contains precompiled native libraries (.so files) that your app depends on.
    ** gradle/
    ** wrapper/: Contains files to help with the Gradle build system.
    * gradle-wrapper.jar: A JAR file for the Gradle wrapper, allowing you to build your project without requiring users to install Gradle.
    * gradle-wrapper.properties: Specifies the version of Gradle to be used and other properties.
    * The .cxx folder is an automatically generated directory containing build artifacts and debug information for native C/C++ libraries used in Android projects, particularly in Flutter and React Native apps that use native code via the Android NDK.

    @ The ios/ Folder
    The ios/ folder contains all the native iOS code and configuration files necessary to build and run your React Native app on an iOS device or simulator.

    * Key Files and Folders
    * Podfile: Specifies dependencies for the iOS part of your React Native app, managed by CocoaPods.
    * Podfile.lock: Locks the versions of the dependencies specified in the Podfile, ensuring consistency across different environments.
    * <ProjectName>.xcworkspace: A workspace file generated by CocoaPods that you use to open your project in Xcode.
    * <ProjectName>.xcodeproj: The Xcode project file containing your app’s project settings and information.
Subfolders
    <ProjectName>/
    * AppDelegate.m or AppDelegate.swift: Manages application-level events and states, the entry point for the iOS app.
    * Info.plist: Contains configuration information for the app, such as bundle identifier, app name, permissions, and other settings.
    ** Assets.xcassets/: Contains the app’s image and icon assets.
    ** Base.lproj/: Contains the main storyboard or launch screen file (LaunchScreen.storyboard).
    ** main.m or main.swift: The main entry point for the app, setting up the application object and the application delegate.
    ** Supporting Files/: Contains additional resources and configurations, such as entitlements and bridging headers (if using Swift).
