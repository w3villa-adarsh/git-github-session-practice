/**
 * Main entry point for the Git GitHub Session Practice project
 * This file demonstrates basic JavaScript functionality
 */

class ProjectManager {
    constructor() {
        this.features = [];
        this.version = '1.0.0';
    }

    addFeature(feature) {
        this.features.push(feature);
        console.log(`Feature "${feature}" added successfully!`);
    }

    listFeatures() {
        console.log('Current features:');
        this.features.forEach((feature, index) => {
            console.log(`${index + 1}. ${feature}`);
        });
    }

    getVersion() {
        return this.version;
    }
}

// Initialize the project manager
const projectManager = new ProjectManager();

// Add some initial features
projectManager.addFeature('Git workflow demonstration');
projectManager.addFeature('Branch management');
projectManager.addFeature('Pull request process');

// Display current features
projectManager.listFeatures();

console.log(`Project version: ${projectManager.getVersion()}`);

module.exports = ProjectManager; 